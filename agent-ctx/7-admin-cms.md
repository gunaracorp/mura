# Task ID: 7 — MURA Admin CMS Panel

Agent: full-stack-developer (Admin)
File delivered: `src/components/views/admin-view.tsx` (~2180 lines, `"use client"`, `export function AdminView()`)

## What was built

A complete WordPress-like CMS admin panel for the MURA website with full CRUD for members, pages, news, and site settings — all supporting 3 languages (ID / EN / AR).

### Auth flow
- `GET /api/auth` on mount → `{authenticated: boolean}`. Spinner while checking.
- If unauthenticated → centered `LoginCard` (emerald-themed) with username/password + "Masuk" button. `POST /api/auth` with `{username, password}`. On success → `setAuthed(true)` + success toast. On error → `t("admin.loginError")` toast.
- Visible amber **Demo Credentials** hint card on the login screen: `admin / mura2024`.
- If authenticated → dashboard with sticky header containing a Logout button (`POST /api/auth?action=logout`).

### Layout
- Sticky emerald header bar (logo mark + title + logout).
- Desktop: left sidebar nav (Dashboard / Anggota / Halaman / Berita / Pengaturan) with emerald active state.
- Mobile: horizontal scrollable `Tabs` nav.
- Content area renders the active section.

### Sections
1. **Dashboard** — 7 stat cards from `useStats()` (total, active, PPIU, PIHK, BPW, provinces, news) with lucide icons + 4 quick-link buttons.
2. **Members (CRUD)** — searchable table (name, type badge, city, status, rating, featured star) in a `ScrollArea`; Dialog editor with all 15+ fields + multilingual description (3 Textareas, AR uses `dir="rtl"` + `font-arabic`); `POST /api/members` → invalidate `["members"]` + `["stats"]`; `PUT /api/members/[id]` for edits; `AlertDialog` confirm → `DELETE`.
3. **Pages (CMS, WordPress-like)** — table (title via `ml()`, slug, status, showInMenu, menuOrder); large Dialog editor with slug auto-suggest from ID title, status, layout, menuOrder, showInMenu Switch, featuredImage, multilingual title/excerpt/content. Content editor = 3 monospace Textareas (ID/EN/AR) alongside a **live `ReactMarkdown` preview** with a language switcher. `POST/PUT /api/pages` → invalidate `["pages"]`.
4. **News (CRUD)** — table (cover thumb, title ml, category badge, publishedAt, status); Dialog editor with slug, category, coverImage, status, datetime-local publishedAt, multilingual title/excerpt/content + live markdown preview. `POST/PUT /api/news` → invalidate `["news"]` + `["stats"]`.
5. **Settings** — loads `useSettings()` once into form; multilingual name/shortName/tagline/address (3 fields each) + single phone/email/whatsapp. `PUT /api/settings` with `{site:{...}}` (ML fields JSON-stringified). Shows current admin user card.

### Multilingual helper
```ts
type ML = { id: string; en: string; ar: string };
const emptyML: ML = { id: "", en: "", ar: "" };
function parseML(s): ML { /* JSON.parse → {id,en,ar} */ }
function toMLString(o: ML): string { return JSON.stringify(o); }
```
All ML content fields are sent as JSON **strings** (stringified `{id,en,ar}`), never objects — matching what the API routes expect.

### Tech notes
- `useQueryClient` invalidates `["members"]`, `["pages"]`, `["news"]`, `["settings"]`, `["stats"]` after each mutation (react-query prefix matching covers all variants).
- `sonner` `toast` for all success/error feedback.
- `AlertDialog` for all delete confirmations.
- Date helpers: `isoToDate` (→ YYYY-MM-DD for `<input type="date">`), `isoToDateTimeLocal` (→ datetime-local).
- `slugify()` for auto-suggesting slugs from the Indonesian title (only when slug field untouched).

### Design
- **No indigo / blue.** Strictly `emerald-600/700`, `amber-500`, `teal-500`, sand.
- Brand utilities: `text-emerald-700 dark:text-emerald-400`, amber hint cards, emerald accent borders.
- RTL: root `dir={dir}`; Arabic textareas/inputs use `dir="rtl"` + `font-arabic` class; logical CSS properties (`text-end`, `ps-*`).
- Responsive: sidebar → tabs on mobile; tables in `ScrollArea` (max-h 60vh); long dialogs scroll internally (`max-h-[92vh] overflow-y-auto`).
- shadcn/ui components used: Card, Button, Badge, Input, Textarea, Label, Select, Switch, Dialog, AlertDialog, Table, Tabs, Skeleton, Separator, ScrollArea.
- lucide-react icons; `react-markdown` for preview.

### Verification
- `bun run lint`: **admin-view.tsx has 0 errors and 0 warnings.** (Pre-existing error in `theme-toggle.tsx` and pre-existing warnings in `article-view.tsx` / `news-view.tsx` / `page-view.tsx` are out of scope and untouched.)
- dev.log: server compiling cleanly; all API routes (`/api/auth`, `/api/members`, `/api/pages`, `/api/news`, `/api/stats`, `/api/settings`) returning 200.

### How a reviewer uses it
1. Navigate to the Admin view (via the header admin button).
2. Log in with `admin` / `mura2024` (shown on the login hint card).
3. Use the sidebar/tabs to manage members, pages, news, and settings in 3 languages.
4. The Pages section is the "WordPress-like" core — add a new page, write markdown in ID/EN/AR, see the live preview, publish.
