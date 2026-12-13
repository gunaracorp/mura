# Task 5 — HomeView (MURA Landing Page)

**Agent**: full-stack-developer (HomeView)
**Task**: Build the MURA HomeView landing page
**File**: `src/components/views/home-view.tsx` (overwritten, ~720 lines, `"use client"`)
**Status**: ✅ Complete — lint-clean, renders HTTP 200, all 8 sections polished

## What was built

8 sections in order, all using the Nusantara Emerald theme (emerald / gold / sand / teal — NO indigo/blue):

1. **Hero** — full-viewport `/mura/hero-kaaba.png` background with multi-layer emerald gradient overlay + pattern, gold "Majelis Umroh Nusantara" badge, staggered framer-motion entrance, gold primary CTA (→ members) + outline secondary (→ contact), 4 glass stat cards (members / provinces / PPIU / PIHK+BPW) with `CountUp` + Skeleton loaders.
2. **Trust Marquee** — `.animate-marquee` of member names (duplicated for seamless loop), edge mask gradient, emerald/gold tinted bg, skeleton fallback.
3. **Stats — "MURA dalam Angka"** — `SectionHeading` + 4 animated cards (members / active / provinces / news) each with lucide icon chip, gradient top accent bar, hover lift, `CountUp`.
4. **About Teaser** — two-column: gold-framed image with floating "Sejak 2017" badge (locale-translated) + `SectionHeading(start)` + description + 3 mini pillar cards (syariah / quality / protection) + Selengkapnya button + `OrnamentDivider`.
5. **Three Pillars (Tiga Pilar)** — 3 large cards PPIU(emerald)/PIHK(gold)/BPW(teal) with lucide icons (MapPinned/Plane/Compass), big abbreviation, watermark, glow-on-hover, full name, description; explore-directory button.
6. **Featured Members** — `useMembers({featured:true}).slice(0,6)`, each card has gradient initials avatar (colored by type), `MemberTypeBadge`, name, city/province, description, star rating, keyboard-accessible (Enter/Space), Lihat Detail → `go({name:"member",id})`; Lihat Semua button.
7. **News Teaser** — `useNews(3)`, 16:10 cover (image w/ hover zoom OR emerald gradient + pattern fallback), category badge, locale-aware date, title, excerpt, Baca Selengkapnya; Lihat Semua button.
8. **CTA** — full-width emerald gradient + pattern + decorative glows, MURA badge, big title, subtitle, benefit chips (split by `·`) with `CheckCircle2`, `OrnamentDivider`, two buttons (Daftar Sekarang → contact, Syarat Keanggotaan → page slug).

## Reusable helpers (in-file)

- `CountUp` — RAF-based count-up, cubic ease-out, in-view triggered via `useInView`, locale-aware `toLocaleString`.
- `Reveal` — `whileInView` motion wrapper with delay prop.
- `fadeUp` / `stagger` — framer-motion `Variants`.
- `formatDate(iso, locale)` — `id-ID` / `ar` aware.
- `memberInitials(name)` — Unicode-aware initial extraction.
- `typeAccent` map — centralizes PPIU=emerald / PIHK=gold / BPW=teal theming.
- `localeTag(locale, id, en, ar)` — inline trilingual strings for keys not in dictionary (stats tag, "Sejak 2017", "Syarat Keanggotaan").

## Design rules honored

- **NO indigo/blue** — emerald / amber-gold / teal / sand throughout.
- **Brand utilities used**: `text-emerald-brand`, `text-gold-brand`, `bg-gold-brand`, `pattern-overlay`, `glass`, `OrnamentDivider`, `SectionHeading`, `MemberTypeBadge`.
- **RTL**: `dir={dir}` root, logical props (`ps/pe/ms/me/start/end/text-start`), `flip-rtl` on directional arrows, marquee auto-reverses.
- **Responsive**: mobile-first; `sm/md/lg` breakpoints; 2-col→4-col grids; stacked→row buttons.
- **Loading**: `Skeleton` for stats / featured / news / marquee.
- **A11y**: `role="button"` + `tabIndex={0}` + Enter/Space handlers on clickable cards; `aria-label` on marquee; `focus-visible` rings.
- **Motion**: framer-motion `whileInView` + `once: true`, staggered children, hover lifts.

## Images generated

Created `scripts/gen-images.ts` and generated 5 images via `z-ai-web-dev-sdk` into `public/mura/`:

| File | Size | Purpose |
|---|---|---|
| `hero-kaaba.png` | 1344×768 (140 KB) | Hero background — Kaaba at dawn |
| `about-pilgrims.png` | 864×1152 (102 KB) | About teaser — pilgrims in du'a |
| `news-1.png` | 1344×768 (116 KB) | News: national coordination meeting |
| `news-2.png` | 1344×768 (108 KB) | News: guide certification |
| `news-3.png` | 1344×768 (115 KB) | News: study desk (neutral prompt to pass content filter) |

Note: the API rejected `1440x720` (720 not a multiple of 32) and flagged a news-3 prompt containing "passport" — used `1344x768` and a neutral desk prompt instead.

## Verification

- `npx eslint src/components/views/home-view.tsx` → **0 errors, 0 warnings**.
- `curl http://localhost:3000/` → **HTTP 200 in 412ms**.
- dev.log: clean compiles, all API hooks (`/api/stats`, `/api/members?featured=true`, `/api/members?`, `/api/news?limit=3`) returning 200, no runtime errors.
- Defensive design: hero/news containers layer emerald gradients + `pattern-overlay` behind `background-image`, so the page was already polished before images were generated.

## Notes for downstream agents

- The HomeView root is `<div dir={dir} className="flex flex-col">` — no `min-h-screen` (the layout shell in `page.tsx` already provides `min-h-screen flex flex-col` with sticky footer).
- `typeAccent` map (PPIU/PIHK/BPW colors) can be extracted to a shared util if other views need it.
- `CountUp` and `Reveal` are generic — candidates for extraction to `src/components/shared/` if reused.
- Other view files (`admin-view`, `article-view`, `news-view`, `page-view`, `theme-toggle`) have pre-existing lint issues from their respective tasks — not touched by this task.
