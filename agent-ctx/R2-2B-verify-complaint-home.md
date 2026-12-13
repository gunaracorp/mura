# R2-2B — Verify + Complaint + Home Enhancement

## Agent
full-stack-developer (Verify+Complaint+Home)

## Task ID
R2-2B

## Deliverables
1. `src/components/views/verify-view.tsx` — Member verification (Cek Keanggotaan) tool with status-coded result cards.
2. `src/components/views/complaint-view.tsx` — Pilgrim complaint portal with form + sidebar stepper.
3. `src/components/views/home-view.tsx` — Enhanced with 4 new sections (ServicesStrip, PartnersSection, EventsTeaser, TestimonialsSection).

## Infrastructure fixes applied (unblocked new sections)
- Regenerated stale Prisma client (`bunx prisma generate`) — R2-1 schema extension wasn't reflected in runtime client.
- Fixed `/api/testimonials/route.ts` orderBy (was using non-existent `createdAt` field).
- Cleared stale `.next/dev` cache to force recompile.

## APIs verified working
- GET /api/testimonials 200 (5 seeded testimonials)
- GET /api/events?status=upcoming 200 (3 upcoming events)
- GET /api/faq 200 (7 FAQs)
- GET /api/gallery 200 (8 gallery items)
- POST /api/complaint 200 (complaint submission works)
- GET /api/members, /api/stats, /api/settings, /api/news all 200
- GET / (home page) 200

## Lint status
`bun run lint` — 0 errors, 0 warnings.

## Files touched
- src/components/views/verify-view.tsx (overwrite stub, ~480 lines)
- src/components/views/complaint-view.tsx (overwrite stub, ~530 lines)
- src/components/views/home-view.tsx (added 4 new sections + imports)
- src/app/api/testimonials/route.ts (fixed orderBy bug)

## Design rules followed
- Nusantara Emerald theme (emerald/gold/sand/teal) — NO indigo/blue.
- rose-500 only for the not-found error state in verify.
- RTL-aware (dir={dir}, logical CSS, flip-rtl, dir="ltr" on LTR values).
- Fully responsive (mobile-first, 1→2→4 col grids).
- Uses existing shadcn/ui (Card, Button, Badge, Input, Textarea, Label, Select, Skeleton, Separator).
- framer-motion for animations, sonner for toasts, lucide-react for icons.
