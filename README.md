# 🚌 Shri Basaveshwara Travels

A premium, fully responsive logistics and bus booking web application for **Shri Basaveshwara Travels** — a Karnataka-based transport company. Built with a modern full-stack setup featuring bus ticket booking, live bus tracking, parcel tracking, curated tour packages, and a personal booking dashboard.

![Tech Stack](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38BDF8?logo=tailwindcss&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Drizzle_ORM-336791?logo=postgresql&logoColor=white)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🎫 **Bus Booking** | Search routes, select seats, confirm bookings with real-time DB |
| 🚌 **Live Bus Tracking** | Simulated GPS tracking with driver contact & ETA |
| 📦 **Parcel Tracking** | Step-by-step delivery timeline from pickup to delivery |
| 🗺️ **Tour Packages** | 6 curated Karnataka / Goa / Temple / Hill Station packages |
| 👤 **User Dashboard** | Sign in, view booking history, download ticket files |
| 📬 **Contact & Inquiries** | Form saved to database, WhatsApp CTA |
| 🖼️ **Gallery** | 3D hover-tilt image grid with lightbox |
| ⭐ **Reviews** | Auto-scrolling customer testimonials carousel |
| 🌙 **Dark / Light Mode** | Toggle with persistent local storage preference |

---

## 🖥️ Tech Stack

### Frontend
- **React 19** + **Vite 7** + **TypeScript 5.9**
- **Tailwind CSS v4** — dark cosmic luxury theme (deep navy, warm gold, royal blue)
- **Framer Motion** — page animations, hover effects, scroll reveals
- **shadcn/ui** — accessible component primitives
- **TanStack Query** — server state and caching
- **Wouter** — lightweight SPA routing

### Backend
- **Express 5** — REST API server
- **PostgreSQL** + **Drizzle ORM** — type-safe database queries
- **Zod v4** — runtime validation (contract-first, generated from OpenAPI spec)
- **Orval** — OpenAPI → React Query hooks + Zod schemas codegen
- **openid-client v6** — Replit OIDC authentication (PKCE)
- **Pino** — structured JSON logging

### Infrastructure
- **pnpm workspaces** monorepo
- Shared libs: `@workspace/db`, `@workspace/api-zod`, `@workspace/api-client-react`, `@workspace/replit-auth-web`

---

## 🗂️ Project Structure

```
├── artifacts/
│   ├── api-server/          # Express API server
│   │   └── src/routes/      # buses, parcels, tours, auth, inquiries, stats
│   └── sbt-travels/         # React + Vite frontend
│       └── src/components/  # All UI sections
├── lib/
│   ├── api-spec/            # OpenAPI YAML (source of truth)
│   ├── api-client-react/    # Generated React Query hooks
│   ├── api-zod/             # Generated Zod schemas
│   ├── db/                  # Drizzle schema & migrations
│   └── replit-auth-web/     # useAuth() hook for browser OIDC
└── scripts/                 # Utility scripts
```

---

## 🚀 Getting Started

### Prerequisites
- Node.js 24+
- pnpm 10+
- PostgreSQL database (set `DATABASE_URL` env var)

### Installation

```bash
# Clone the repo
git clone https://github.com/YOUR_USERNAME/sbt-travels.git
cd sbt-travels

# Install dependencies
pnpm install

# Push database schema
pnpm --filter @workspace/db run push

# Start the API server (port 8080)
pnpm --filter @workspace/api-server run dev

# Start the frontend (port 3000)
pnpm --filter @workspace/sbt-travels run dev
```

### Environment Variables

| Variable | Required | Description |
|---|---|---|
| `DATABASE_URL` | ✅ | PostgreSQL connection string |
| `SESSION_SECRET` | ✅ | Secret for session signing |
| `PORT` | ✅ | Port for each service (auto-set in Replit) |
| `BASE_PATH` | ✅ | Base URL path (auto-set in Replit) |

### Codegen (after editing OpenAPI spec)

```bash
pnpm --filter @workspace/api-spec run codegen
```

---

## 🚌 Live Demo

Try these sample IDs:

| Feature | Sample Input |
|---|---|
| Bus Tracking | `KA01AB1234`, `KA-456`, `KA19F2345` |
| Parcel Tracking | `SBT20250001`, `SBT20250002`, `SBT20250003` |

---

## 📄 License

MIT © Shri Basaveshwara Travels
