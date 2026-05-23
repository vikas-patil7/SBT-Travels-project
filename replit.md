# Shri Basaveshwara Travels

A premium, fully responsive logistics and bus booking website for Shri Basaveshwara Travels — a Karnataka-based transport company offering bus ticket booking, parcel tracking, live bus status, and curated tour packages.

## Run & Operate

- `pnpm --filter @workspace/api-server run dev` — run the API server (port 8080)
- `pnpm --filter @workspace/sbt-travels run dev` — run the frontend (port 22953)
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- Required env: `DATABASE_URL` — Postgres connection string

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Frontend: React + Vite + Tailwind CSS + Framer Motion
- API: Express 5
- DB: PostgreSQL + Drizzle ORM
- Validation: Zod (`zod/v4`), `drizzle-zod`
- API codegen: Orval (from OpenAPI spec)
- Build: esbuild (CJS bundle)

## Where things live

- `lib/api-spec/openapi.yaml` — OpenAPI spec (source of truth for all API contracts)
- `lib/db/src/schema/` — Drizzle ORM schema (buses, bookings, parcels, tours, inquiries)
- `artifacts/api-server/src/routes/` — Express route handlers
- `artifacts/sbt-travels/src/components/` — All React page sections
- `artifacts/sbt-travels/src/App.tsx` — Main app router
- `artifacts/sbt-travels/src/index.css` — Theme (dark cosmic luxury: navy + gold + royal blue)

## Architecture decisions

- Single-page scrollable layout — all sections on one page with smooth anchor navigation
- Dark-first theme (deep navy `228 72% 7%`, warm gold `46 65% 52%`, royal blue `215 56% 23%`)
- Bus tracking uses in-memory mock data (no real GPS integration) — realistic simulation with known bus numbers (KA01AB1234, KA-456, KA19F2345)
- Parcel tracking uses database-backed records with seeded sample data (SBT20250001–SBT20250003)
- Stats are hardcoded in the API route (no DB table needed for static numbers)

## Product

- **Hero** — Cinematic full-screen hero with particle background, animated stats (live from API)
- **Bus Booking** — City search, date picker, real bus results from DB, seat selection UI, booking confirmation
- **Live Bus Tracking** — Enter bus number, see live location simulation, ETA, driver contact, animated map
- **Parcel Tracking** — Enter tracking ID, animated timeline showing Picked → InTransit → OutForDelivery → Delivered
- **Tour Packages** — 6 curated packages (Karnataka, Goa, Temple, Hill Station) with filterable category tabs and detail modal
- **Why Choose Us** — Animated feature cards with hover glow effects
- **Customer Reviews** — Auto-scrolling testimonial carousel
- **Gallery** — 3D hover tilt image gallery with lightbox
- **Contact** — Inquiry form (saves to DB), WhatsApp CTA, office details
- **Footer** — Quick links, social icons, copyright
- **Floating WhatsApp** — Always-visible animated WhatsApp button

## User preferences

_Populate as you build — explicit user instructions worth remembering across sessions._

## Gotchas

- Bus tracking bus numbers are case-insensitive: KA01AB1234, KA-456, KA19F2345
- Parcel tracking IDs must be uppercase: SBT20250001, SBT20250002, SBT20250003
- Always run codegen after editing `lib/api-spec/openapi.yaml`

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
