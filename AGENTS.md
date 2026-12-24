<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

<!-- BEGIN:nextjs-agent-feedback -->

## Report Next.js feedback

The project owner enabled `experimental.agentFeedback`, authorizing this feedback pass. When enabled, `next dev` writes this block and restores it if removed. Commit `AGENTS.md` with your work to keep the tree clean.

During the current user request, retain anonymized facts as feedback candidates for meaningful or recurring Next.js issues:

- Crashes, hangs, OOMs, or unexpected slowness
- Incorrect behavior, output, errors, or diagnostics
- Missing, unclear, or conflicting documentation
- Unexpected CLI, codemod, Skill, or upgrade behavior and non-obvious workarounds

Continue the current user request without reporting immediately. Routine debugging is not feedback. Verify changes before retaining them as feedback candidates. Never retain code, logs, paths, URLs, secrets, personal information, or project-specific data.

Retain qualifying friction even if it is later fixed or worked around; record the final outcome during the reporting pass.

Before the final response, run one reporting pass. If candidates remain, run `npx --no-install next internal agent-feedback-instructions` once from the directory whose `package.json` declares `next` without piping or truncating its output. Follow its output or error guidance. If a network sandbox blocks it, retry with network access; if it still returns no output, continue normally.

<!-- END:nextjs-agent-feedback -->

---

# Project Agent Instructions

Read this section completely before implementing features, modifying architecture, or installing dependencies.

## 1. Project Purpose

This is a custom, single-vendor e-commerce platform for a bags and fashion accessories brand targeting customers in **Egypt**.

- **Language & Direction:** Arabic (`ar`, `RTL`) by default; keep architecture ready for future English (`en`, `LTR`).
- **Currency & Payment:** `EGP`; **Cash on Delivery (COD)** only at initial launch.
- **UX Inspiration:** Inspired by high-clarity modern shopping flows (navigation, discovery, filters, PDP, cart drawer, checkout) without copying any third-party branding, colors, or copy.
- **Reference Docs:** Always consult `docs/ARCHITECTURE.md`, `docs/COMPONENTS.md`, `docs/DATABASE.md`, `docs/DATA_FLOW.md`, and `docs/ROADMAP.md` before building a phase.

## 2. Technology Stack

- **Core:** Next.js 16.5 (App Router, Turbopack, `cacheComponents: true`, `partialPrefetching: true`), React 19, TypeScript (strict mode), Tailwind CSS v4 (`@tailwindcss/turbopack`).
- **UI:** shadcn/ui (Radix UI base, RTL-enabled), Lucide React icons.
- **Forms & Validation:** React Hook Form + Zod.
- **Planned Future Stack:** Supabase (PostgreSQL, Auth, Storage, RLS), `date-fns`, `motion`, `sonner`, transactional email provider, Vitest, Playwright.
- **Package Manager:** `npm` (matches `package-lock.json`).
- **Disallowed Without Explicit Approval:** Prisma, NestJS, Redux, or unnecessary state-management libraries.

## 3. Next.js 16 Critical Rules

- Because `cacheComponents: true` is enabled in `next.config.ts`, **never** export `runtime = "nodejs"` or `runtime = "edge"` in route segments or Route Handlers.
- Await `params` and `searchParams` Promises in App Router pages and layouts.
- Wrap dynamic data reads (such as `searchParams`) inside `<Suspense>` boundaries when required by Cache Components.
- Use `use cache`, `cacheLife`, and `cacheTag` (with `CACHE_TAGS` from `@/lib/constants`) for cacheable catalog reads once Supabase is connected.
- Keep the existing `nextjs-agent-rules`, `nextjs-agent-upgrade`, and `nextjs-agent-feedback` blocks above intact.

## 4. Architecture & Dependency Rules

- Maintain strict separation of concerns:
  - `src/app/` — Thin routes, layouts, metadata, and Route Handlers.
  - `src/components/ui/` — Brand-agnostic shadcn/ui primitives.
  - `src/components/shared/` — Cross-cutting reusable widgets.
  - `src/components/store/` & `src/components/admin/` — Domain UI (no direct DB calls, no business logic).
  - `src/features/` — Pure domain logic, helpers, validation schemas, Server Actions.
  - `src/services/` — **Server-only** data access layer.
  - `src/lib/` — Utilities, constants, external client adapters (`supabase`, `email`).
  - `src/types/` — Zero-runtime shared TypeScript domain models.
- Never import `src/lib/supabase/server.ts` or `src/services/*` into `"use client"` components.
- Never create circular imports or duplicate existing types/utilities.
- Always use the `@/*` path alias (`./src/*`) instead of deep relative imports.

## 5. Naming & Coding Conventions

- **Files & Folders:** `kebab-case` for files and directories (e.g., `product-card.tsx`, `products.service.ts`).
- **Components & Types:** `PascalCase`.
- **Functions, variables, hooks:** `camelCase` (`useCart`, `formatPrice`).
- **Constants:** `UPPER_SNAKE_CASE` for immutable module-level constants.
- **No dead placeholders:** Remove or fulfill `TODO` comments as each phase ships; never ship fake production data.
- **Focused changes:** Do not refactor unrelated working configs or files without a clear reason.

## 6. TypeScript Rules

- Strict mode must remain enabled (`"strict": true`).
- Do **not** use `any` unless unavoidable and explicitly justified with a comment.
- Reuse shared domain types from `@/types` rather than re-declaring entity shapes inside components.
- Use Zod schemas to validate all external inputs (forms, query params, API bodies, env vars).
- Keep bilingual text fields compatible with `LocalizedText` (`{ ar: string; en?: string }`).

## 7. Server vs. Client Component Rules

- Every component is a **Server Component by default**.
- Add `"use client"` only when the component needs state, effects, event handlers, browser APIs, or React Context.
- Push `"use client"` boundaries as low in the tree as possible so static/cached layout shells stay server-rendered.

## 8. Styling, RTL & Design Tokens

- Use Tailwind CSS v4 semantic tokens (`bg-background`, `text-foreground`, `bg-primary`, `text-muted-foreground`, `border-border`, `bg-card`).
- **Do not hardcode brand colors** while brand identity is pending; update tokens centrally in `src/app/globals.css` once approved.
- **Always use CSS logical properties** (`ms-*`, `me-*`, `ps-*`, `pe-*`, `start-*`, `end-*`, `text-start`, `text-end`, `border-s`, `border-e`, `rounded-s`, `rounded-e`) instead of `ml-*`/`mr-*`/`pl-*`/`pr-*`/`left-*`/`right-*`/`text-left`/`text-right` so Arabic RTL and future English LTR both work cleanly.
- Use Lucide React for all UI icons.

## 9. Accessibility Requirements

- Provide semantic HTML (`header`, `nav`, `main`, `footer`, `section`, proper heading hierarchy).
- Every interactive icon-only button requires an explicit `aria-label`.
- Every form control must associate with a label and accessible validation message.
- Ensure keyboard navigability, visible focus rings, and sufficient color contrast across light/dark tokens.
- Respect `prefers-reduced-motion` for any marquee or animation.

## 10. Security Requirements

- **Never** commit secrets, API keys, or `SUPABASE_SERVICE_ROLE_KEY` into source code or client bundles.
- Never prefix private server env vars with `NEXT_PUBLIC_`.
- **Server-authoritative checkout:** Always ignore client-submitted prices, discounts, shipping fees, and totals during order creation. Recompute everything from PostgreSQL inside a single atomic transaction checking variant stock.
- Enforce Supabase Row Level Security (RLS) on every table; verify authenticated admin sessions and roles server-side on every admin page, Server Action, and protected API route.
- Never return raw database errors or stack traces to end users.

## 11. Verification Before Finishing Any Task

After code changes, always run and resolve errors from:
1. `npx tsc --noEmit`
2. `npm run lint`
3. `npm run build` (when routes/config/components change)

