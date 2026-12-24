# Architecture Overview

This document defines the technical architecture for our single-vendor bags and fashion accessories e-commerce platform (Egypt market, Arabic RTL default, ready for future English LTR).

> **Current Phase:** Architecture and project scaffolding only. No business logic, live database connections, or final brand identity have been implemented yet.

---

## 1. Architectural Approach

We use a **modular monolith** built on Next.js 16 (App Router) with clear separation of concerns across thin routing pages, feature modules, service contracts, shared domain types, and UI primitives.

### Core Principles

1. **Server Components by default** — Only mark components with `"use client"` when interactivity, browser APIs, React state, or client context is genuinely required.
2. **Feature-oriented modularity** — Domain rules (cart calculations, filter parsing, checkout payloads, order transitions, shipping matching) live under `src/features/*`, separate from UI presentation.
3. **Clear data access boundary** — All external persistence and backend queries go through `src/services/*` backed by `src/lib/supabase/*` (future Phase 6).
4. **Type safety end-to-end** — Strict TypeScript with shared contracts in `src/types/*` and runtime validation with Zod at trust boundaries.
5. **No unnecessary abstractions or heavy libraries** — No Redux, Prisma, or separate NestJS backend. React Context is reserved for minimal global UI state (e.g., shopping cart).
6. **RTL-first with future LTR readiness** — Logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`) and `LocalizedText` fields (`{ ar, en? }`).

---

## 2. Application Layers

```mermaid
flowchart TD
    Routes["App Router Pages & Route Handlers (src/app/)"]
    UI["Domain UI Components (src/components/store|admin/)"]
    Primitives["Design System Primitives (src/components/ui/)"]
    Features["Feature Logic & Validation (src/features/ + src/lib/validations/)"]
    Services["Service Data Layer (src/services/)"]
    Infra["Infrastructure Adapters (src/lib/supabase/, src/lib/email/)"]
    Types["Shared Contracts & Config (src/types/, src/config/, src/lib/constants.ts)"]

    Routes --> UI
    Routes --> Services
    Routes --> Features
    UI --> Primitives
    UI --> Features
    Features --> Services
    Services --> Infra
    UI --> Types
    Features --> Types
    Services --> Types
    Infra --> Types
```

### Layer Responsibilities

| Layer | Location | Responsibility |
| --- | --- | --- |
| **Routing & Shells** | `src/app/` | Route definitions, layouts, metadata, loading/error boundaries, API Route Handlers. Keep thin. |
| **UI Primitives** | `src/components/ui/` | Accessible shadcn/ui components built on Radix UI and Tailwind CSS v4. Brand-agnostic. |
| **Shared Components** | `src/components/shared/` | Cross-cutting reusable widgets (e.g., currency display, logo slot, WhatsApp link button). |
| **Domain Components** | `src/components/store/`, `src/components/admin/` | Feature-specific storefront and admin UI. No direct database queries or business logic. |
| **Feature Modules** | `src/features/` | Pure domain helpers, URL filter parsers, cart state reducers, validation schemas, Server Actions. |
| **Services Layer** | `src/services/` | Server-only data access contracts wrapping Supabase queries, cache tagging, and mutations. |
| **Infrastructure** | `src/lib/supabase/`, `src/lib/email/` | External SDK clients and adapters. |
| **Configuration** | `src/config/` | Site metadata, navigation definitions, safe environment variable access. |
| **Domain Types** | `src/types/` | Zero-runtime TypeScript contracts shared across every layer. |

---

## 3. Dependency Boundaries

- `src/types/` must **not** import from any other application folder.
- `src/components/ui/` must **not** import from `src/features/`, `src/services/`, or `src/components/store|admin/`.
- `src/components/store/` and `src/components/admin/` must **not** import from `src/lib/supabase/` or call database clients directly.
- `src/features/` must **not** import React UI components from `src/components/store/` or `src/components/admin/`.
- `src/services/` is **server-only** and must **not** be imported into `"use client"` modules.
- Avoid circular imports and avoid barrel-exporting server-only modules into shared client barrels.

---

## 4. Routing Strategy

### Storefront Route Group: `src/app/(store)/`
Uses a Next.js route group so URLs stay clean (`/`, `/products`, `/cart`, `/checkout`) while sharing a storefront-specific shell (`StoreHeader`, `CartDrawer`, `StoreFooter`) completely isolated from the admin panel.

| Route | Purpose | Rendering Strategy (Planned) |
| --- | --- | --- |
| `/` | Homepage merchandising & discovery | Cached static shell + cached catalog sections (`use cache`) |
| `/products` | Full catalog with filters & sorting | Dynamic `searchParams` behind `Suspense` |
| `/products/[slug]` | Product details & variant selector | Cached product data + dynamic stock availability |
| `/categories/[slug]` | Category-scoped product listing | Dynamic `searchParams` with cached category metadata |
| `/collections/[slug]` | Curated/seasonal collection listing | Dynamic `searchParams` with cached collection metadata |
| `/search` | Keyword search & filtering | Dynamic `searchParams` |
| `/cart` | Full cart view | Static shell + Client cart state |
| `/checkout` | Guest COD checkout (Egypt) | Static shell + Client form submitting to `/api/orders` |
| `/order-success` | Confirmation view | Dynamic order reference display |
| `/about`, `/contact` | Brand & contact info | Cached / static |

### Admin Segment: `src/app/admin/`
Isolated from the storefront layout.

> **Architectural Note for Phase 7:** Move authenticated admin routes (`/admin`, `/admin/products`, `/admin/categories`, `/admin/orders`, `/admin/settings`) into an `src/app/admin/(dashboard)/` route group so `/admin/login` can render a clean centered login view without the admin sidebar/header shell, while keeping all public URLs identical.

### API Route Handlers: `src/app/api/`
- `/api/orders` (`POST` for COD order submission; future admin-only `GET` if needed outside Server Components).
- **Important Next.js 16 rule:** Because `cacheComponents: true` is enabled in `next.config.ts`, **never** export `runtime = "nodejs"` or `runtime = "edge"` in route segments. Next.js runs Cache Components and Route Handlers on Node.js automatically.

---

## 5. Server vs. Client Component Strategy

| Use Server Components for | Use Client Components (`"use client"`) for |
| --- | --- |
| Page shells, layouts, metadata (`generateMetadata`) | Cart drawer, cart quantity controls, checkout form |
| Product/category/order data fetching via services | Filter drawer, price slider, interactive sort/color filters |
| Static sections (footer, breadcrumbs, specs, FAQ wrapper) | Variant selector, image gallery lightbox/zoom |
| Admin tables receiving prefetched rows | Search dialog, mobile menu sheet, dropdowns, modals |

Keep `"use client"` boundaries as low in the component tree as possible to minimize shipped JavaScript.

---

## 6. Next.js 16 & Styling Decisions

- **`src/` directory:** Adopted during scaffolding by moving starter `app/` into `src/app/` and updating `@/*` alias to `./src/*`.
- **Cache Components & Partial Prefetching:** Preserved from the Next.js 16.5.3 starter (`cacheComponents: true`, `partialPrefetching: true`). Planned catalog reads will use `"use cache"`, `cacheLife`, and `cacheTag` (see `CACHE_TAGS` in `src/lib/constants.ts`).
- **Tailwind CSS v4 + `@tailwindcss/turbopack`:** Preserved existing Turbopack loader setup.
- **Neutral Design Tokens:** Defined in `src/app/globals.css` with CSS variables and shadcn/ui RTL support (`--rtl`). Colors remain neutral placeholders until final brand identity is approved.
- **Typography:** Temporary neutral Arabic + Latin Google Font pairing (`next/font/google`), easily swapped once brand typography is selected.

---

## 7. Planned Future Dependencies (Not Installed Yet)

To keep the foundation lean, the following planned stack packages are intentionally deferred until their implementation phases:

- `date-fns` — Date formatting/manipulation (Phases 7–8).
- `motion` — Selective micro-interactions & animations (Phases 2–4).
- `sonner` (via shadcn/ui) — Toast notifications (Phase 5).
- `@supabase/supabase-js`, `@supabase/ssr` — Database, Auth, Storage (Phase 6).
- Transactional email SDK (e.g., `resend`) — Order emails (Phase 8).
- `vitest` — Unit testing (Phase 9).
- `@playwright/test` — End-to-end testing (Phase 9).
