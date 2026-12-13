# R3-2 — Certifications overview + detail views

## Task
Build two view components for MURA (Majelis Umroh Nusantara):
- `src/components/views/certifications-view.tsx` — overview grid of 4 certifications (PPIU, PIHK, BPW, KAN)
- `src/components/views/certification-detail-view.tsx` — detail page (header, process stepper, requirements sidebar, benefits, apply CTA)

## Pre-flight fixes
- Found `/api/certifications` returning HTTP 500 (`db.certification.findMany` undefined) — same Prisma cache issue R2-1 hit.
- Fix: touched `next.config.ts` → Next dev server restarted cleanly → PrismaClient regenerated from current `@prisma/client` (which has Certification + CertificationStep + CertificationRequirement models).
- Verified `GET /api/certifications` → 200 with 4 certs; `GET /api/certifications/PPIU` → 200 with 5 steps + 8 requirements.

## Design notes
- Accent colors per cert (from `cert.color`): emerald (PPIU), gold/amber (PIHK), teal (BPW), amber (KAN).
- Icon mapper: moon-star→MoonStar, kaaba→Landmark, plane→Plane, award→Award.
- All UI via `t()`, all data via `ml(value, locale)`.
- RTL: wrap root in `dir={dir}`, logical CSS (`ps-`, `pe-`, `start-`, `end-`), `flip-rtl` on directional icons.
- NO indigo/blue. Emerald/gold/sand/teal/amber only.

## Files written
- `src/components/views/certifications-view.tsx`
- `src/components/views/certification-detail-view.tsx`

## Worklog
- Will append `Task ID: R3-2` block to `/home/z/my-project/worklog.md` after verification.
