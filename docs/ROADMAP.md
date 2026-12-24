# Implementation Roadmap

This roadmap sequences implementation into focused phases so each milestone can be reviewed, tested, and shipped cleanly without premature complexity.

---

## Phase 1: Foundation and Design System *(Current — Architecture Scaffolded)*
- [x] Inspect existing Next.js 16 / React 19 / Tailwind CSS v4 project.
- [x] Migrate `app/` into `src/app/` and update path alias (`@/*` -> `./src/*`).
- [x] Configure RTL root foundation, neutral CSS variable tokens, and strict TypeScript.
- [x] Initialize shadcn/ui (Radix UI + RTL + Lucide React) with foundational primitives.
- [x] Create domain TypeScript types (`src/types/*`), config, constants, service contracts, feature boundaries, route placeholders, and architecture documentation (`README.md`, `AGENTS.md`, `docs/*`).
- [ ] Apply final brand identity (colors, logo, Arabic & English typography) once provided by the client.

## Phase 2: Storefront Layout and Homepage
- Implement shared storefront shell (`AnnouncementBar`, `AnnouncementMarquee`, `StoreHeader`, `DesktopNavigation`, `MobileNavigation`, `MobileMenu`, `SearchDialog`, `CartButton`, `StoreFooter`, `Breadcrumbs`).
- Implement homepage merchandising sections (`HeroSection`, `CategorySection`, `FeaturedProductsSection`, `BestSellersSection`, `NewArrivalsSection`, `PromotionalBanner`, `WhyChooseUsSection`, `TestimonialsSection`, `FAQSection`, optional `NewsletterSection`).
- Build `/about` and `/contact` pages (with WhatsApp deep link button).
- Optionally add `motion` for tasteful scroll/transition choreography.

## Phase 3: Product Listing and Discovery
- Implement `ProductCard`, `ProductImage`, `ProductPrice`, `ProductBadge`, `ProductGrid`, `ProductCount`.
- Implement URL-driven filtering (`ProductFilters`, `FilterDrawer`, `CategoryFilter`, `PriceRangeFilter`, `ColorFilter`, `AvailabilityFilter`, `SortSelect`).
- Implement `/products`, `/categories/[slug]`, `/collections/[slug]`, and `/search` with `SearchResults` and `SearchInput`.

## Phase 4: Product Details
- Implement `/products/[slug]` with `ProductGallery`, `ProductInformation`, `ProductTitle`, `ProductPricing`, `ProductVariantSelector`, `ProductQuantitySelector`, `StockStatus`, `AddToCartButton`, `BuyNowButton`, `ProductDescription`, `ProductSpecifications`, `ProductAccordion`, and `RelatedProducts`.
- Add dynamic SEO metadata (`generateMetadata`) and structured data (`Product` JSON-LD).

## Phase 5: Cart and Checkout
- Install shadcn/ui `sonner` for toast feedback.
- Implement pure cart logic (`src/features/cart`), `CartProvider`, `useCart`, `CartDrawer`, and `/cart` page (`CartPageContent`, `CartItem`, `CartQuantityControl`, `CartSummary`, `EmptyCart`, `RemoveCartItemButton`).
- Implement `/checkout` UI (`CheckoutForm`, `CustomerInformationForm`, `AddressForm`, `GovernorateSelect`, `CityInput`, `ShippingSummary`, `OrderSummary`, `PaymentMethodSelector` [COD only], `PlaceOrderButton`) with React Hook Form + Zod.
- Implement `/order-success` page shell.

## Phase 6: Database and Backend
- Install `@supabase/supabase-js` and `@supabase/ssr`.
- Finalize price storage unit (`numeric(12,2)` vs integer piasters), create SQL schema migrations, indexes, and RLS policies based on `docs/DATABASE.md`.
- Implement `src/lib/supabase/client.ts` and `src/lib/supabase/server.ts`.
- Implement atomic transactional COD order creation RPC + `POST /api/orders`.
- Implement real `productsService`, `categoriesService`, `ordersService`, and `shippingService` with Next.js 16 `use cache` + `CACHE_TAGS` invalidation.
- Configure Supabase Storage buckets (`product-images`, `store-assets`).

## Phase 7: Admin Dashboard
- Install `date-fns` for order timestamps and reporting ranges.
- Split authenticated routes under `src/app/admin/(dashboard)/` and implement `/admin/login` with Supabase Auth.
- Build admin layout (`AdminSidebar`, `AdminHeader`, `AdminNavigation`, `AdminMobileNavigation`, `AdminBreadcrumbs`).
- Build dashboard overview (`DashboardOverview`, `StatsCard`, `RecentOrdersTable`, `RecentProductsTable`, optional `SalesOverview`).
- Build full Product, Category, Order, Inventory, and Settings management (`ProductsTable`, `ProductForm`, `ProductImagesUploader`, `ProductVariantsForm`, `CategoriesTable`, `OrdersTable`, `OrderDetails`, `OrderStatusControl`, `WhatsAppContactButton`, `StoreSettingsForm`, `ShippingSettingsForm`, `ContactSettingsForm`).

## Phase 8: Notifications
- Select and configure transactional email provider (`src/lib/email/client.ts`).
- Create Arabic-first HTML email templates (customer order confirmation + owner new-order alert).
- Hook non-blocking notification dispatch into successful order creation with failure logging.
- Finalize WhatsApp click-to-chat message templates for customer support and admin order confirmations.

## Phase 9: Testing and Deployment
- Install `vitest` and write unit tests for pure feature logic (pricing, discounts, cart reducers, Zod schemas, Egyptian phone validation, shipping fee calculation, order status transitions).
- Install `@playwright/test` and write E2E tests covering discovery -> filter -> product variant -> cart -> COD checkout -> admin login -> order status update.
- Audit accessibility (RTL keyboard navigation, focus states, ARIA labels, contrast), Core Web Vitals, security headers, RLS policies, and environment variables.
- Configure CI checks (`typecheck`, `lint`, `test`, `build`) and deploy to production.
