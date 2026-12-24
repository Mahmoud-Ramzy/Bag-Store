# Planned Data Flow

This document describes the end-to-end planned data flows across storefront, backend, admin dashboard, and notifications.

---

## 1. Product Browsing

```mermaid
sequenceDiagram
    participant Browser
    participant RSC as Server Component Page
    participant Service as productsService
    participant Cache as Next.js Cache (use cache)
    participant DB as Supabase PostgreSQL

    Browser->>RSC: GET / or /products/[slug]
    RSC->>Service: getFeatured() / getBySlug(slug)
    Service->>Cache: Lookup by CACHE_TAGS
    alt Cache miss
        Cache->>DB: SELECT active product + variants + images
        DB-->>Cache: Rows
    end
    Cache-->>RSC: Typed Product / ProductSummary[]
    RSC-->>Browser: Streamed HTML shell + product markup
```

- Draft and archived products are never exposed to storefront queries or RLS policies.

---

## 2. Search and Filtering

1. Customer adjusts search query, category, price range, color swatch, availability toggle, or sort selector.
2. Client filter controls update URL search parameters (e.g., `/products?color=black&sort=price_asc&inStock=true`) using `router.replace` so links are shareable, bookmarkable, and back-button friendly.
3. Server Component reads async `searchParams` (Next.js 16), parses/sanitizes them via helpers in `src/features/products`, and calls `productsService.list(filters)`.
4. Filtered `PaginatedResult<ProductSummary>` streams back to `ProductGrid`, `ProductCount`, and pagination controls.

---

## 3. Add to Cart (Client State)

1. Customer selects a variant (color + optional size) and quantity on `ProductDetails` (or quick-add on future cards).
2. `AddToCartButton` dispatches into `CartProvider` backed by pure helpers in `src/features/cart`.
3. Cart caps quantity at the variant's known `stockQuantity` for UX feedback and persists the minimal payload to `localStorage`.
4. `CartButton` badge updates immediately and `CartDrawer` opens with updated items and **display-only** subtotal.
5. No database write occurs on cart mutations for guest users at launch.

---

## 4. Checkout (Egypt, COD Only)

1. Customer navigates to `/checkout`.
2. `CheckoutForm` uses React Hook Form + Zod (`src/features/checkout`) to validate full name, Egyptian mobile number, secondary phone (optional), email (optional), governorate, city, street address, building/apartment, and landmark.
3. Selecting a governorate updates `ShippingSummary` with the matching zone's estimated fee and delivery window (free-shipping threshold preview when applicable).
4. `PaymentMethodSelector` defaults to and locks onto **Cash on Delivery (`cod`)** for initial launch.

---

## 5. Order Creation (Server-Authoritative)

```mermaid
sequenceDiagram
    participant Client as CheckoutForm
    participant API as POST /api/orders
    participant Zod as Zod Validator
    participant DB as Supabase RPC (Transaction)
    participant Email as Email Adapter (Phase 8)

    Client->>API: { customer, address, items: [{ variantId, quantity }], paymentMethod: "cod" }
    API->>Zod: Validate & sanitize payload
    API->>DB: Verify active variants, authoritative prices, stock >= qty
    API->>DB: Compute shipping fee from shipping_zones + free-shipping rule
    API->>DB: Atomic TX: insert order + order_items snapshots + decrement stock
    DB-->>API: { orderId, orderNumber, total }
    API--)Email: Async non-blocking customer + admin notification
    API-->>Client: 201 Created { orderNumber, total, status: "pending" }
    Client->>Client: Clear cart & navigate to /order-success
```

**Critical security rule:** Client-submitted prices, discounts, shipping fees, and totals are **ignored**. Only `variantId` and `quantity` are accepted from the client, and all monetary calculations occur server-side.

---

## 6. Admin Order Management

1. Admin signs in via `/admin/login` (Supabase Auth).
2. Server checks session + active `admin_profiles` record before loading `/admin/orders`.
3. Admin views filtered orders table, opens `/admin/orders/[id]`, inspects customer address & immutable item snapshots, and optionally clicks `WhatsAppContactButton` (`https://wa.me/...` deep link with pre-filled Arabic confirmation message — no paid WhatsApp Business API required initially).
4. Changing status calls a validated Server Action (checking allowed transitions in `src/features/orders`) that updates `orders.status` and records `updated_at`.
5. Cancelling or returning an order may optionally restore variant stock according to explicit business rules finalized in Phase 7.

---

## 7. Notifications

- **Order Confirmation (Customer — optional when email provided):** Sent via transactional email adapter (`src/lib/email/client.ts`) after successful order commit.
- **New Order Alert (Store Owner):** Sent to `ORDER_NOTIFICATION_EMAIL` (from env/settings) with order number, items, total COD amount, governorate, and link to `/admin/orders/[id]`.
- **Resilience:** Email failures are logged for retry and **never** roll back a successfully persisted COD order.
- **WhatsApp:** Handled via click-to-chat deep links (`wa.me`) for both storefront support and admin order confirmation follow-up.
