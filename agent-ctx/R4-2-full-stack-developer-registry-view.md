# Task R4-2 — RegistryView (public Kemenag Registry directory)

## What I built
- `/home/z/my-project/src/components/views/registry-view.tsx` (~700 lines, "use client", `export function RegistryView()`)

## Stack & APIs consumed
- `useI18n()` → `{ t, dir }` + custom `useL()` helper for locale-branched literals (Organizer/Location/Revoked/Expired/Address/Phone/Email/Website)
- `useRegistry({type, province, status, search})` → `RegistryItem[]` (debounced 300ms search)
- `useRegistryStats()` → `{ total, ppiu, pihk, active, muraMembers, byProvince[] }`
- `MemberTypeBadge`, `StatusBadge` from `@/components/shared/badges`
- `SectionHeading`, `OrnamentDivider` from `@/components/shared/section`
- shadcn: `Card`, `Button`, `Badge`, `Input`, `Select`, `Skeleton`, `Table*`, `Dialog`, `ScrollArea`
- lucide-react: Search, MapPin, Building2, MoonStar, Landmark, CheckCircle2, AlertTriangle, Calendar, ExternalLink, Phone, Mail, Globe, Info, ChevronRight
- framer-motion for entrance animations (StatCard, MobileCard, province bars)

## Page structure (7 sections)
1. **Hero band** — `bg-gradient-emerald` + `pattern-overlay` + `SectionHeading` (white text overrides)
2. **Amber note banner** — `border-amber-500/40 bg-amber-50/80` + AlertTriangle icon chip + `t("registry.note.title")` + `t("registry.note.desc")`
3. **Stats row** — 4 StatCard grid (Building2/MoonStar/Landmark/CheckCircle2) — Total / PPIU / PIHK / Active
4. **Sticky filter bar** (`top-16 z-30 bg-background/95 backdrop-blur`) — search Input + 3 FilterSelect (Type/Province/Status) + results count
5. **Registry table/list** — desktop Table (7 cols, clickable rows) + mobile stacked Cards; both open shared Dialog with phone/email/website/address/source
6. **By-province bar chart** — top 10 provinces from `useRegistryStats().byProvince`, bars width-proportional to count, emerald gradient
7. **Footer note** — muted Card with Info icon + `t("registry.dataSource")` + `t("registry.disclaimer")`

## Key components extracted
- `StatCard` — icon chip + big tabular-nums number + label, skeleton when loading
- `FilterSelect` — label + Select wrapper (label hidden on mobile)
- `MuraMemberBadge` — KEY differentiator: emerald+CheckCircle2 when isMuraMember=true, gray+zinc dot when false
- `DetailRow` — icon chip + label + value (linkified for tel/mailto/http)
- `RegistryDesktopRow` — clickable TableRow with 7 cells, ChevronRight flip-rtl
- `RegistryMobileCard` — clickable Card with name/type/location/license/year/badges
- `TableSkeleton`, `MobileCardSkeleton` — loading states

## Design rules followed
- ✅ NO indigo / NO blue (strict emerald + amber + gold + sand Nusantara palette)
- ✅ `amber-500` for note banner (warning style)
- ✅ `emerald-500` for active/MURA badges
- ✅ Mobile-first responsive (grid-cols-2 → lg:grid-cols-4 stats; `hidden md:block` table + `md:hidden` cards)
- ✅ RTL: `dir={dir}` root + logical CSS (ps-/pe-/ms-/me-/start-/end-) + `flip-rtl` on ChevronRight
- ✅ Loading skeletons + empty state with Building2 icon
- ✅ shadcn/ui components used throughout
- ✅ framer-motion entrance animations
- ✅ ESLint clean (0 errors, 0 warnings) — used `type IconType = ComponentType<{className?: string}>` to satisfy `@typescript-eslint/no-empty-object-type`

## Runtime issue fixed
- `/api/registry` and `/api/registry/stats` returned 500 because the cached `globalThis.prisma` instance (from before R4-1 schema extension) didn't know about `OfficialRegistry` model
- Fixed via `touch next.config.ts` → forced dev server restart → both endpoints return 200 with 63 seeded entries (45 PPIU + 18 PIHK across 10+ provinces)
- Same fix pattern used in R3-2 for certifications

## Verified via agent-browser
- EN: hero / note / 4 stats (63/45/18/63) / 63 results table / clickable row → dialog with tel:mailto:https: links / search "absas" → 1 result / "Distribution by Province" with DKI Jakarta etc. / footer source + disclaimer
- AR (RTL): html dir=rtl lang=ar; hero "السجل الرسمي للوزارة"; note "ملاحظة مهمة"; stats "إجمالي المنظمين"; filter "المقاطعة" / "الكل"; column "المنظم"; by-province "التوزيع حسب المقاطعة"; footer "المصدر: وزارة الشؤون الدينية الإندونيسية" + "البيانات معلوماتية. تحقق رسميًا عبر قنوات الوزارة"
- No console errors; no runtime errors; all 200 responses

## Files touched
- `src/components/views/registry-view.tsx` (overwrote stub with full implementation)
- `next.config.ts` (touched only — no content change, to force dev server restart)
- `worklog.md` (appended R4-2 entry)
- `agent-ctx/R4-2-full-stack-developer-registry-view.md` (this file)
