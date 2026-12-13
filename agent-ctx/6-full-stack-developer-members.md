# Task 6 — Members Directory + Member Detail Views

**Agent:** full-stack-developer (Members)
**Task ID:** 6
**Status:** ✅ Complete

## Files Modified
1. `src/components/views/members-view.tsx` — overwritten (was a stub)
2. `src/components/views/member-detail-view.tsx` — overwritten (was a stub)

## What Was Built

### Members Directory (`members-view.tsx`)
- **Hero band**: emerald gradient (`bg-gradient-emerald`) + `pattern-overlay` + dark bottom gradient. `SectionHeading` wrapped in a div that overrides text colors via descendant selectors so the gold tag remains visible on dark.
- **Sticky filter bar** (top-16, below the sticky header) inside a `Card`:
  - Debounced search input (300ms via `useEffect` timer) with leading `Search` icon
  - Type / Province / Status `Select` dropdowns (reusable `FilterSelect` helper)
  - Province options sourced from `useProvinces()`
  - Result count: `{n} {t("common.results")}`
- **Member grid**: responsive 1 / sm:2 / lg:3 columns of `Card`s. Each card has:
  - Type-tinted gradient logo placeholder with initials (emerald=PPIU, amber=PIHK, teal=BPW) — or real `logo` image when present
  - `MemberTypeBadge` + `StatusBadge` (top-right)
  - Bold `line-clamp-1` name, city/province with `MapPin`, 5-star rating (amber-400) with one-decimal value
  - License number pill (emerald-tinted) with `BadgeCheck`
  - Full-width "Lihat Detail" CTA → `go({name:"member", id})` with `ArrowRight` + `flip-rtl`
  - Hover: `-translate-y-1` + `shadow-xl` + emerald border tint
- **Loading**: 6-card skeleton grid (`MemberCardSkeleton`)
- **Empty state**: `Users` icon in emerald circle + message + reset button when filters active
- framer-motion staggered entrance per card

### Member Detail (`member-detail-view.tsx`)
- **Back button** (ghost, `ArrowLeft` + `flip-rtl`) → `back()`
- **Header Card** (gradient emerald + pattern overlay):
  - Large logo/initials (h-24, `ring-white/20`)
  - `MemberTypeBadge` (white-tinted) + `StatusBadge`
  - Big `h1` name, city/province with `MapPin`
  - Prominent star rating (amber-300 on dark) + "Anggota Sejak" with locale-formatted `joinDate`
  - Action buttons: "Kunjungi Website" (target _blank) + "Hubungi" (tel:/mailto:), glassy white-on-emerald, `dir="ltr"` on links
- **Two-column layout** (lg:grid-cols-3):
  - **Left main (2/3)**: "Tentang" card with `ml(member.description, locale)` + `OrnamentDivider`; "Informasi Penyelenggara" card with 2-col `InfoRow` grid (license, join date, type full name, province) + address block
  - **Right sidebar (1/3)**: "Kontak" card with `ContactItem` rows (iconed, clickable, `dir="ltr"` values); "Status" card with `StatusBadge` + `ShieldCheck` + locale-aware trust message; "Lokasi" card with styled emerald-gradient map placeholder
- **Loading**: `DetailSkeleton`. **Not found**: centered Card with `Building2` + back-to-directory button
- framer-motion staggered entrance

## Design Compliance
- ✅ NO indigo/blue — emerald/gold/sand/teal/amber only
- ✅ Brand utilities: `bg-gradient-emerald`, `pattern-overlay`, `OrnamentDivider`, `text-gold-brand`, `text-emerald-600`
- ✅ Mobile-first responsive (`sm:`, `md:`, `lg:`)
- ✅ RTL: root `dir={dir}`, logical CSS (`ps-`/`pe-`/`ms-`/`me-`), `flip-rtl` on arrows, `dir="ltr"` on phone/email/website/rating
- ✅ Uses shadcn/ui: `Card`, `Button`, `Input`, `Select`, `Skeleton`, `Separator`, `Badge` (via shared badges)
- ✅ lucide-react icons, framer-motion animations
- ✅ i18n via `t()`, `ml()` for description, locale-aware date formatting

## Verification
- `npx eslint` on both files → 0 errors, 0 warnings
- Dev server compiled successfully after writes (dev.log shows `✓ Compiled` entries)
- `/api/members` responds 200 (verified in dev.log)
- API hooks used: `useMembers({type, province, status, search})`, `useMember(id)`, `useProvinces()`
