# Storefront E-Commerce Foundation

Architecture and project scaffolding for a custom, single-vendor e-commerce platform specializing in bags and fashion accessories for the **Egypt** market.

- **Default Language / Direction:** Arabic (`ar`, `RTL`), architected for future English (`en`, `LTR`).
- **Initial Currency / Payment:** Egyptian Pound (`EGP`), **Cash on Delivery (COD)** only.
- **Current Status:** **Phase 1 — Foundation & Architecture Scaffolding Only.** Business logic, final brand identity, Supabase database tables, and live API integrations have not been implemented yet.

---

## Technology Stack

### Installed (Foundation)
- **Framework:** Next.js 16.5.3 (App Router, Turbopack, Cache Components)
- **UI Library:** React 19.3.1
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS 4.3.3 (`@tailwindcss/turbopack`)
- **UI Primitives:** shadcn/ui (Radix UI base, RTL-enabled) + Lucide React
- **Forms & Validation:** React Hook Form + Zod (installed for foundational `Form` component and upcoming phases)
- **Linting:** ESLint 10 (`eslint-config-next`)

### Planned for Later Phases (Not Installed Yet)
- `date-fns` — Date formatting & reporting ranges
- `motion` — Selective UI animations
- `sonner` (via shadcn/ui) — Toast notifications
- `@supabase/supabase-js`, `@supabase/ssr` — PostgreSQL, Auth, Storage, RLS
- Transactional email SDK (e.g., Resend) — Order emails
- `vitest` — Unit testing
- `@playwright/test` — End-to-end testing

---

## Getting Started

1. **Install dependencies** (uses `npm`, matching `package-lock.json`):
   ```bash
   npm install
   ```
2. **Optional environment file** (not required until Phase 6):
   ```bash
   cp .env.example .env.local
   ```
3. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000).

## Available Commands

| Command | Description |
| --- | --- |
| `npm run dev` | Start Next.js development server (Turbopack) |
| `npm run build` | Create production build |
| `npm run start` | Run production server locally |
| `npm run lint` | Run ESLint across the codebase |
| `npx tsc --noEmit` | Run TypeScript type check |

---

## Project Structure

```text
├── docs/                      # Architecture, components, DB, data flow, roadmap
├── public/
│   ├── fonts/
│   ├── icons/
│   └── images/                # products/, banners/, categories/
├── src/
│   ├── app/
│   │   ├── (store)/           # Customer storefront routes
│   │   ├── admin/             # Admin dashboard routes
│   │   ├── api/orders/        # Order Route Handler placeholder
│   │   ├── layout.tsx         # Root RTL layout
│   │   ├── globals.css        # Tailwind v4 + neutral design tokens
│   │   ├── error.tsx          # Global error boundary
│   │   ├── loading.tsx        # Root loading skeleton
│   │   └── not-found.tsx      # 404 page
│   ├── components/
│   │   └── ui/                # Foundational shadcn/ui primitives
│   ├── config/                # Site metadata, navigation, env access
│   ├── contexts/              # Minimal client contexts (future)
│   ├── data/                  # Empty typed dev fixture placeholder
│   ├── features/              # Feature modules (products, cart, checkout, etc.)
│   ├── hooks/                 # Shared custom hooks (future)
│   ├── lib/                   # Utils, constants, Supabase & email stubs
│   ├── services/              # Server-only data access contracts
│   └── types/                 # Shared TypeScript domain models
├── .env.example
├── AGENTS.md                  # Permanent instructions for AI coding agents
└── README.md
```

---

## Documentation

- [`AGENTS.md`](./AGENTS.md) — Rules and conventions for AI coding agents (**read before coding**).
- [`docs/ARCHITECTURE.md`](./docs/ARCHITECTURE.md) — Layers, routing, caching, Server/Client strategy.
- [`docs/COMPONENTS.md`](./docs/COMPONENTS.md) — Full storefront & admin component blueprint.
- [`docs/DATABASE.md`](./docs/DATABASE.md) — Planned PostgreSQL schema, ER diagram, and RLS strategy.
- [`docs/DATA_FLOW.md`](./docs/DATA_FLOW.md) — Browsing, filtering, cart, COD checkout, orders, notifications.
- [`docs/ROADMAP.md`](./docs/ROADMAP.md) — Phased implementation plan (Phases 1–9).
