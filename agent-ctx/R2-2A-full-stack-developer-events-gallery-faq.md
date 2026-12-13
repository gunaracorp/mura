# R2-2A — full-stack-developer (Events+Gallery+FAQ)

## Task
Build 3 new view components for the MURA website, inspired by the best Indonesian Hajj/Umrah association websites:
1. **EventsView** (`src/components/views/events-view.tsx`) — calendar/agenda page with upcoming/past tabs
2. **GalleryView** (`src/components/views/gallery-view.tsx`) — photo gallery grid + Dialog lightbox
3. **FaqView** (`src/components/views/faq-view.tsx`) — FAQ accordion with category sidebar

## Foundation referenced (DO NOT MODIFY)
- `src/lib/i18n.tsx` — `useI18n()` returns `{ t, locale, dir, isRTL }`; `ml(value, locale, fallback)`
- `src/lib/api.ts` — `useEvents(status?)`, `useGallery(category?)`, `useFaq()` hooks + `EventItem`/`GalleryItemData`/`FaqItem` interfaces
- `src/lib/nav-store.ts` — `useNav()` returns `{ go, view, back }` with View type including `events | gallery | faq | contact | complaint | members`
- `src/components/shared/section.tsx` — `SectionHeading({tag,title,subtitle,align})`, `SectionTag`, `OrnamentDivider`
- `src/components/shared/badges.tsx`, `src/app/globals.css` — design tokens (emerald-brand, gold-brand, sand-brand, pattern-overlay, glass, bg-gradient-emerald, flip-rtl)
- shadcn/ui: `Card`, `Button`, `Badge`, `Skeleton`, `Tabs`, `Dialog`, `Accordion`, `Separator`, `ScrollArea`
- Available `t()` keys: events.*, gallery.*, faq.*, members.all, common.*, cta.*

## Work Log
1. Read worklog.md and all reference files to understand the design language established by the MembersView, NewsView, and HomeView.
2. Built `events-view.tsx` (~340 lines): emerald hero band + Tabs (Mendatang/Selesai) + responsive 2-col grid of EventCards (cover image with date badge + category badge + title + description + location + date range + Register/status) + skeleton + empty state + bottom CTA. framer-motion staggered entrance.
3. Built `gallery-view.tsx` (~370 lines): emerald hero band + category filter pills + responsive 2/3/4-col grid of clickable image cards (hover zoom + overlay with title + date) + Dialog lightbox with object-contain image + caption + custom close button. framer-motion staggered entrance.
4. Built `faq-view.tsx` (~470 lines): emerald hero band + 2-col layout (sticky sidebar with category tabs + mini contact CTA / accordion area with per-category sections) + Accordion with ReactMarkdown-rendered answers (custom p/ul/ol/a renderers) + bottom "Masih ada pertanyaan?" CTA with contact channels. Locale-aware count label (pertanyaan/questions/أسئلة).
5. Generated 5 missing images via z-ai-web-dev-sdk into `/public/mura/`: event-training.png, event-meeting.png, gallery-1.png, gallery-2.png, gallery-3.png. (scripts/gen-images-r2.ts)
6. Diagnosed dev-server-side Prisma cache issue (the running `next dev` had been started before R2-1 extended the Prisma schema). /api/events|gallery|faq|testimonials were 500. Fix: touched `next.config.ts` to force Next.js to cleanly restart its dev server; after restart, the PrismaClient was instantiated from the freshly generated @prisma/client containing all new models. Endpoints now 200.
7. Ran ESLint on the 3 new view files: 0 errors, 0 warnings.
8. Verified all three views via `agent-browser` in both English and Arabic (RTL):
   - EventsView: tabs work, cards render with localized titles/locations, Register buttons on upcoming, status pill on past.
   - GalleryView: 8 items render in grid, filter pills work, clicking opens Dialog lightbox with title + date + custom close.
   - FaqView: 4 category sections with accordion triggers, expanding reveals ReactMarkdown answer, sidebar tabs work, "Still have questions?" CTA at bottom, Arabic RTL renders correctly with localized labels.

## Design Rules Followed
- **NO indigo or blue.** Strictly emerald/gold/sand/teal. Used brand utilities: `bg-gradient-emerald`, `pattern-overlay`, `text-gold-brand`, `bg-gold-brand`, `text-emerald-600`, `bg-amber-500/15`, etc.
- **Fully responsive** (mobile-first; `sm:`, `md:`, `lg:`). Events grid: 1-col mobile, 2-col lg. Gallery grid: 2-col mobile, 3-col md, 4-col lg. FAQ: 2-col layout on lg (sidebar + accordion), stacked on mobile.
- **RTL support**: root `dir={dir}`; logical CSS properties (`ps-`, `pe-`, `ms-`, `me-`, `start-`, `end-`, `text-start`); `flip-rtl` on ArrowRight/ChevronRight; `dir="ltr"` on date ranges/phone/email.
- **Existing shadcn/ui**: Card, Button, Badge, Skeleton, Tabs (TabsList/TabsTrigger/TabsContent), Dialog (DialogContent/DialogTitle), Accordion (AccordionItem/AccordionTrigger/AccordionContent). No custom primitives.
- **lucide-react icons**: CalendarDays, MapPin, Clock, ArrowRight, CheckCircle2, Sparkles, Images, Maximize2, X, HelpCircle, MessageCircle, ChevronRight, Phone, Mail.
- **framer-motion**: subtle staggered entrance (delay i*0.04~0.05 capped at 0.4s).
- **Dates**: `new Date(iso).toLocaleDateString(locale === "ar" ? "ar" : "id-ID", {year, month, day})`.

## Multilingual
- All UI strings via `t("key")`.
- All data (title, description, question, answer) via `ml(value, locale)`.
- Category labels for FAQ localized inline (umum→Umum/General/عام, etc.) via local `localizeCategoryLabel()` helper.
- Question-count label localized inline via `questionsLabel(locale, count)` (pertanyaan/questions/أسئلة).
- "Still have questions?" CTA title localized inline (Masih ada pertanyaan?/Still have questions?/هل ما زال لديك أسئلة؟).

## Files Touched
- `src/components/views/events-view.tsx` (created/overwrote stub, ~340 lines)
- `src/components/views/gallery-view.tsx` (created/overwrote stub, ~370 lines)
- `src/components/views/faq-view.tsx` (created/overwrote stub, ~470 lines)
- `scripts/gen-images-r2.ts` (new — image generation script)
- `public/mura/event-training.png`, `event-meeting.png`, `gallery-1.png`, `gallery-2.png`, `gallery-3.png` (new — 5 AI-generated images)
- `next.config.ts` (touched to force dev server restart; no content change)
- `worklog.md` (appended R2-2A entry)
- `agent-ctx/R2-2A-full-stack-developer-events-gallery-faq.md` (this file)

## Stage Summary
- 3 polished, production-quality view components delivered, lint-clean, verified in EN + AR (RTL) via agent-browser.
- Strictly emerald/gold/sand/teal theme (NO indigo/blue). Per-category accent system (rapat=emerald, pelatihan=amber, seminar=teal, kegiatan=amber for events; ibadah=emerald, kegiatan=amber for gallery; umum=emerald, keanggotaan=amber, perlindungan=teal, sertifikasi=amber for FAQ).
- All existing MURA design patterns reused (hero header band with descendant-color overrides, sticky sidebar/filter, hover lift + shadow-xl, framer-motion staggered entrance, Skeleton loaders, empty state with icon-in-emerald-circle).
- Bonus fixes: diagnosed and resolved stale-PrismaClient issue blocking the 4 new API endpoints (events/gallery/faq/testimonials); generated 5 missing images so all seed-referenced image paths now resolve.
- APIs `/api/events`, `/api/gallery`, `/api/faq` all return 200 with seeded data (5 events, 8 gallery items, 7 FAQs across 4 categories).
