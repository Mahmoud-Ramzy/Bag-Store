# Component Blueprint

This document defines the complete planned component architecture for the storefront and admin dashboard.

> **Status:** Blueprint only. Final UI components are intentionally not implemented during scaffolding. Build them phase by phase following `docs/ROADMAP.md`.

---

## Legend
- **SC** = Server Component (default)
- **CC** = Client Component (`"use client"`)

---

## 1. Storefront Components

### A. Shared Layout (`src/components/store/layout/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `AnnouncementBar` | SC | `src/components/store/layout/announcement-bar.tsx` | Top promotional notice strip configured from store settings. | `{ text: LocalizedText; linkUrl?: string; enabled?: boolean }` | `Link`, optional `AnnouncementMarquee` |
| `AnnouncementMarquee` | CC | `src/components/store/layout/announcement-marquee.tsx` | Smooth scrolling text strip when multiple messages exceed viewport width. | `{ messages: string[]; pauseOnHover?: boolean }` | CSS animation / reduced-motion media support |
| `StoreHeader` | SC | `src/components/store/layout/store-header.tsx` | Primary sticky header uniting logo, navigation, search trigger, and cart trigger. | `{ navItems: NavItem[]; logoUrl?: string; storeName: string }` | `DesktopNavigation`, `MobileNavigation`, `SearchDialog`, `CartButton` |
| `DesktopNavigation` | SC | `src/components/store/layout/desktop-navigation.tsx` | Horizontal desktop navigation bar with optional category dropdown links. | `{ items: NavItem[] }` | `Link`, `DropdownMenu` (optional submenu) |
| `MobileNavigation` | CC | `src/components/store/layout/mobile-navigation.tsx` | Mobile hamburger trigger controlling slide-over menu state. | `{ items: NavItem[] }` | `Button`, `Sheet`, `MobileMenu`, `Menu` icon |
| `MobileMenu` | CC | `src/components/store/layout/mobile-menu.tsx` | Drawer navigation list tailored for RTL mobile touch targets. | `{ items: NavItem[]; onNavigate?: () => void }` | `Link`, `Separator` |
| `SearchDialog` | CC | `src/components/store/layout/search-dialog.tsx` | Modal search overlay triggered from header icon/shortcut. | `{ open?: boolean; onOpenChange?: (open: boolean) => void }` | `Dialog`, `SearchInput`, quick links |
| `SearchInput` | CC | `src/components/store/search/search-input.tsx` | Controlled search input supporting submit to `/search?q=...` and debounced preview. | `{ defaultValue?: string; placeholder?: string; onSubmitQuery?: (q: string) => void }` | `Input`, `Button`, `Search` icon, `useRouter` |
| `CartButton` | CC | `src/components/store/layout/cart-button.tsx` | Header cart trigger showing live item count badge and opening `CartDrawer`. | `{ className?: string }` | `Button`, `Badge`, `ShoppingBag` icon, `useCart` |
| `CartDrawer` | CC | `src/components/store/cart/cart-drawer.tsx` | Slide-over mini-cart panel with quick item adjustments and checkout CTA. | `{ open: boolean; onOpenChange: (open: boolean) => void }` | `Sheet`, `CartItem`, `EmptyCart`, `Separator`, `Button` |
| `StoreFooter` | SC | `src/components/store/layout/store-footer.tsx` | Global footer with navigation groups, contact details, social/WhatsApp links, legal notice. | `{ groups: FooterNavGroup[]; contact?: ContactSettings; storeName: string }` | `Link`, `Separator`, WhatsApp link |
| `Breadcrumbs` | SC | `src/components/shared/breadcrumbs.tsx` | Accessible RTL-aware breadcrumb trail (`aria-label="breadcrumb"`). | `{ items: { label: string; href?: string }[] }` | `Link`, `ChevronLeft` / `ChevronRight` (flipped logically for RTL) |

### B. Homepage (`src/components/store/home/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `HeroSection` | SC | `src/components/store/home/hero-section.tsx` | Primary above-the-fold editorial hero showcasing headline, imagery, and CTA. | `{ title: string; subtitle?: string; ctaLabel: string; ctaHref: string; imageUrl: string; imageAlt: string }` | `next/image`, `Button`, `Link` |
| `HeroSlider` | CC | `src/components/store/home/hero-slider.tsx` | Multi-slide hero carousel (implement only if client supplies multiple banners). | `{ slides: HeroSlide[]; autoPlayMs?: number }` | `HeroSection` slides, swipe/dot controls |
| `CategorySection` | SC | `src/components/store/home/category-section.tsx` | Grid/row displaying featured bag & accessory categories. | `{ title: string; categories: Category[]; viewAllHref?: string }` | `CategoryCard`, `Link` |
| `CategoryCard` | SC | `src/components/store/home/category-card.tsx` | Visual category tile linking to `/categories/[slug]`. | `{ category: Category }` | `next/image`, `Link` |
| `FeaturedProductsSection` | SC | `src/components/store/home/featured-products-section.tsx` | Merchandised section highlighting featured products. | `{ title: string; products: ProductSummary[]; viewAllHref?: string }` | `ProductGrid` |
| `BestSellersSection` | SC | `src/components/store/home/best-sellers-section.tsx` | Merchandised section showcasing best-selling items. | `{ title: string; products: ProductSummary[]; viewAllHref?: string }` | `ProductGrid` |
| `NewArrivalsSection` | SC | `src/components/store/home/new-arrivals-section.tsx` | Merchandised section highlighting newly arrived products. | `{ title: string; products: ProductSummary[]; viewAllHref?: string }` | `ProductGrid` |
| `PromotionalBanner` | SC | `src/components/store/home/promotional-banner.tsx` | Mid-page campaign/collection spotlight banner. | `{ title: string; description?: string; ctaLabel: string; ctaHref: string; imageUrl?: string }` | `next/image`, `Button`, `Link` |
| `WhyChooseUsSection` | SC | `src/components/store/home/why-choose-us-section.tsx` | Trust strip highlighting quality, Egypt COD delivery, exchange policy, support. | `{ items: { iconName: string; title: string; description: string }[] }` | Lucide icons, `Card` |
| `TestimonialsSection` | SC | `src/components/store/home/testimonials-section.tsx` | Customer review cards section. | `{ title: string; testimonials: { id: string; author: string; quote: string; rating?: number }[] }` | `Card` |
| `FAQSection` | CC | `src/components/store/home/faq-section.tsx` | Expandable frequently asked questions section (shipping, COD, returns). | `{ title: string; items: { id: string; question: string; answer: string }[] }` | Accordion primitive (add in Phase 2) |
| `NewsletterSection` | CC | `src/components/store/home/newsletter-section.tsx` | Optional email capture form (implement only if marketing list is requested). | `{ title: string; description?: string }` | `Input`, `Button`, React Hook Form + Zod |

### C. Product Discovery (`src/components/store/products/`, `categories/`, `search/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `ProductGrid` | SC | `src/components/store/products/product-grid.tsx` | Responsive product card grid with empty-state handling. | `{ products: ProductSummary[]; columns?: 2 \| 3 \| 4 }` | `ProductCard` |
| `ProductCard` | SC | `src/components/store/products/product-card.tsx` | Clickable product card showing image, badges, title, price, and optional color dots. | `{ product: ProductSummary; priority?: boolean }` | `Link`, `ProductImage`, `ProductBadge`, `ProductPrice` |
| `ProductImage` | SC | `src/components/store/products/product-image.tsx` | Aspect-ratio-locked image frame with graceful placeholder fallback. | `{ src?: string; alt: string; priority?: boolean; sizes?: string }` | `next/image` |
| `ProductPrice` | SC | `src/components/store/products/product-price.tsx` | Displays formatted EGP price and optional strikethrough original price. | `{ originalPrice: number; discountedPrice?: number \| null; currency?: CurrencyCode; size?: "sm" \| "md" \| "lg" }` | Locale currency formatter |
| `ProductBadge` | SC | `src/components/store/products/product-badge.tsx` | Compact label badge (New, Sale %, Best Seller, Out of Stock). | `{ variant: "new" \| "sale" \| "bestseller" \| "out_of_stock"; label?: string }` | `Badge` |
| `ProductFilters` | CC | `src/components/store/products/product-filters.tsx` | Desktop sidebar container coordinating URL-backed catalog filters. | `{ categories: Category[]; availableColors: ProductColorOption[]; filters: ProductFilterParams }` | `CategoryFilter`, `PriceRangeFilter`, `ColorFilter`, `AvailabilityFilter`, `Button` |
| `FilterDrawer` | CC | `src/components/store/products/filter-drawer.tsx` | Mobile slide-over sheet hosting `ProductFilters`. | `{ activeCount: number; children: React.ReactNode }` | `Sheet`, `Button`, `SlidersHorizontal` icon |
| `CategoryFilter` | CC | `src/components/store/categories/category-filter.tsx` | Category filter links/checkboxes syncing with URL params. | `{ categories: Category[]; selectedSlug?: string; onChange: (slug?: string) => void }` | `Button` / `Link` |
| `PriceRangeFilter` | CC | `src/components/store/products/price-range-filter.tsx` | Min/max EGP price inputs updating query params on apply. | `{ minPrice?: number; maxPrice?: number; onApply: (range: { min?: number; max?: number }) => void }` | `Input`, `Button` |
| `ColorFilter` | CC | `src/components/store/products/color-filter.tsx` | Accessible swatch multi-select for filtering by product color. | `{ colors: ProductColorOption[]; selectedKeys: string[]; onToggle: (key: string) => void }` | Accessible swatch buttons |
| `AvailabilityFilter` | CC | `src/components/store/products/availability-filter.tsx` | Toggle to show in-stock products only. | `{ checked: boolean; onChange: (checked: boolean) => void }` | Native checkbox/switch |
| `SortSelect` | CC | `src/components/store/products/sort-select.tsx` | Dropdown selector updating catalog `sort` query param. | `{ value: ProductSortOption; onChange: (value: ProductSortOption) => void }` | `Select` |
| `ProductCount` | SC | `src/components/store/products/product-count.tsx` | Accessible live summary of matching result count. | `{ total: number; shown?: number }` | Plain localized text |
| `SearchResults` | SC | `src/components/store/search/search-results.tsx` | Renders query header, result count, and matching `ProductGrid` or empty-search tips. | `{ query: string; results: PaginatedResult<ProductSummary> }` | `ProductCount`, `ProductGrid` |

### D. Product Details (`src/components/store/products/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `ProductGallery` | CC | `src/components/store/products/product-gallery.tsx` | Primary image viewer with thumbnails, active variant sync, and optional zoom. | `{ images: ProductImage[]; activeVariantId?: string \| null }` | `next/image`, thumbnail buttons |
| `ProductInformation` | CC | `src/components/store/products/product-information.tsx` | Coordinates selected variant state across gallery, pricing, stock, and purchase actions. | `{ product: Product }` | `ProductTitle`, `ProductPricing`, `ProductVariantSelector`, `StockStatus`, `ProductQuantitySelector`, `AddToCartButton`, `BuyNowButton`, `ProductAccordion` |
| `ProductTitle` | SC | `src/components/store/products/product-title.tsx` | Renders product heading, category link, and optional SKU. | `{ title: string; categoryName?: string; categoryHref?: string; sku?: string }` | `Link` |
| `ProductPricing` | SC | `src/components/store/products/product-pricing.tsx` | Prominent PDP pricing with savings indicator. | `{ originalPrice: number; discountedPrice?: number \| null; currency?: CurrencyCode }` | `ProductPrice`, `ProductBadge` |
| `ProductVariantSelector` | CC | `src/components/store/products/product-variant-selector.tsx` | Color swatch and optional size button selectors driven by available variants. | `{ variants: ProductVariant[]; selectedVariantId: string; onSelect: (variant: ProductVariant) => void }` | Swatch & size buttons |
| `ProductQuantitySelector` | CC | `src/components/store/products/product-quantity-selector.tsx` | Accessible `+/-` quantity stepper bounded by available variant stock. | `{ value: number; max: number; onChange: (qty: number) => void; disabled?: boolean }` | `Button`, `Minus`/`Plus` icons |
| `StockStatus` | SC | `src/components/store/products/stock-status.tsx` | Clear indicator for In Stock, Low Stock, or Out of Stock. | `{ quantity: number; lowStockThreshold?: number }` | `Badge` |
| `AddToCartButton` | CC | `src/components/store/products/add-to-cart-button.tsx` | Adds selected variant + quantity to cart context and provides feedback. | `{ product: Product; variant: ProductVariant; quantity: number; disabled?: boolean }` | `Button`, `useCart`, future `sonner` toast |
| `BuyNowButton` | CC | `src/components/store/products/buy-now-button.tsx` | Adds selected variant to cart and navigates directly to `/checkout`. | `{ product: Product; variant: ProductVariant; quantity: number; disabled?: boolean }` | `Button`, `useCart`, `useRouter` |
| `ProductDescription` | SC | `src/components/store/products/product-description.tsx` | Formatted editorial description copy. | `{ description: string }` | Semantic prose markup |
| `ProductSpecifications` | SC | `src/components/store/products/product-specifications.tsx` | Structured table/list of material, dimensions (cm), weight, closure, and care notes. | `{ specifications: ProductSpecifications }` | `Separator` or `<dl>` layout |
| `RelatedProducts` | SC | `src/components/store/products/related-products.tsx` | Horizontal/grid showcase of complementary or same-category items. | `{ title: string; products: ProductSummary[] }` | `ProductGrid` |
| `ProductAccordion` | CC | `src/components/store/products/product-accordion.tsx` | Collapsible PDP panels (Description, Specifications, Shipping & COD, Returns). | `{ product: Product }` | `ProductDescription`, `ProductSpecifications`, Accordion primitive |

### E. Cart (`src/components/store/cart/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `CartPageContent` | CC | `src/components/store/cart/cart-page-content.tsx` | Two-column `/cart` layout rendering items and summary or empty state. | None (reads `useCart`) | `CartItem`, `CartSummary`, `EmptyCart` |
| `CartItem` | CC | `src/components/store/cart/cart-item.tsx` | Single cart line showing thumbnail, title, color/size, unit price, controls, and line total. | `{ item: CartItem; compact?: boolean }` | `next/image`, `Link`, `CartQuantityControl`, `RemoveCartItemButton` |
| `CartSummary` | CC | `src/components/store/cart/cart-summary.tsx` | Displays subtotal, shipping note (calculated at checkout), and checkout button. | `{ subtotal: number; itemCount: number; currency?: CurrencyCode }` | `Card`, `Separator`, `Button`, `Link` |
| `CartQuantityControl` | CC | `src/components/store/cart/cart-quantity-control.tsx` | Compact stepper updating item quantity inside `CartProvider`. | `{ itemId: string; quantity: number; maxQuantity: number }` | `Button`, `Minus`/`Plus` icons, `useCart` |
| `EmptyCart` | SC | `src/components/store/cart/empty-cart.tsx` | Friendly empty-state prompt with CTA back to `/products`. | `{ ctaHref?: string }` | `ShoppingBag` icon, `Button`, `Link` |
| `RemoveCartItemButton` | CC | `src/components/store/cart/remove-cart-item-button.tsx` | Accessible remove action for a cart item. | `{ itemId: string; productName: string }` | `Button`, `Trash2` icon, `useCart` |

### F. Checkout (`src/components/store/checkout/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `CheckoutForm` | CC | `src/components/store/checkout/checkout-form.tsx` | Main checkout orchestrator using React Hook Form + Zod; submits to `POST /api/orders`. | `{ shippingZones: ShippingZone[] }` | `Form`, `CustomerInformationForm`, `AddressForm`, `PaymentMethodSelector`, `OrderSummary`, `ShippingSummary`, `PlaceOrderButton` |
| `CustomerInformationForm` | CC | `src/components/store/checkout/customer-information-form.tsx` | Full name, primary phone (EG), secondary phone, and optional email fields. | `{ control: Control<CheckoutFormValues> }` | `FormField`, `Input` |
| `AddressForm` | CC | `src/components/store/checkout/address-form.tsx` | Egyptian delivery address inputs (street, building/floor, apartment, landmark, notes). | `{ control: Control<CheckoutFormValues> }` | `GovernorateSelect`, `CityInput`, `FormField`, `Input` |
| `GovernorateSelect` | CC | `src/components/store/checkout/governorate-select.tsx` | Select dropdown for Egypt's 27 governorates updating shipping fee quote. | `{ value?: EgyptianGovernorate; onChange: (gov: EgyptianGovernorate) => void }` | `Select`, `EGYPTIAN_GOVERNORATES` |
| `CityInput` | CC | `src/components/store/checkout/city-input.tsx` | City / district / area text input bound to checkout form. | `{ control: Control<CheckoutFormValues> }` | `FormField`, `Input` |
| `ShippingSummary` | SC/CC | `src/components/store/checkout/shipping-summary.tsx` | Shows computed zone fee, free-shipping progress, and estimated delivery days. | `{ quote: ShippingRateQuote \| null; subtotal: number }` | `Card`, `Truck` icon |
| `OrderSummary` | CC | `src/components/store/checkout/order-summary.tsx` | Read-only review of cart items, subtotal, shipping fee, and COD total due. | `{ items: CartItem[]; subtotal: number; shippingFee: number; currency?: CurrencyCode }` | `Card`, `Separator`, `ProductPrice` |
| `PaymentMethodSelector` | CC | `src/components/store/checkout/payment-method-selector.tsx` | Displays available payment methods (initial launch: Cash on Delivery only). | `{ value: PaymentMethod; onChange: (method: PaymentMethod) => void; availableMethods: readonly PaymentMethod[] }` | `Card`, `Banknote` icon |
| `PlaceOrderButton` | CC | `src/components/store/checkout/place-order-button.tsx` | Submit button with pending spinner, disabled guard, and accessible status text. | `{ isSubmitting: boolean; disabled?: boolean; total?: number }` | `Button`, `Loader2` icon |

---

## 2. Admin Components

### A. Admin Layout (`src/components/admin/layout/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `AdminSidebar` | SC/CC | `src/components/admin/layout/admin-sidebar.tsx` | Persistent desktop navigation sidebar for admin routes. | `{ items: NavItem[]; storeName: string }` | `AdminNavigation`, `Separator` |
| `AdminHeader` | CC | `src/components/admin/layout/admin-header.tsx` | Top bar with mobile menu trigger, breadcrumbs slot, and signed-in admin menu. | `{ adminName?: string; children?: React.ReactNode }` | `AdminMobileNavigation`, `DropdownMenu`, `Button` |
| `AdminNavigation` | CC | `src/components/admin/layout/admin-navigation.tsx` | Active-route-aware nav links (`usePathname`). | `{ items: NavItem[]; onNavigate?: () => void }` | `Link`, Lucide icons |
| `AdminMobileNavigation` | CC | `src/components/admin/layout/admin-mobile-navigation.tsx` | Slide-over drawer hosting `AdminNavigation` on small screens. | `{ items: NavItem[] }` | `Sheet`, `Button`, `AdminNavigation` |
| `AdminBreadcrumbs` | SC | `src/components/admin/layout/admin-breadcrumbs.tsx` | Contextual admin navigation trail. | `{ items: { label: string; href?: string }[] }` | `Breadcrumbs` |

### B. Dashboard (`src/components/admin/dashboard/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `DashboardOverview` | SC | `src/components/admin/dashboard/dashboard-overview.tsx` | Composes KPI cards and recent activity tables on `/admin`. | `{ stats: DashboardStats; recentOrders: Order[]; recentProducts: ProductSummary[] }` | `StatsCard`, `RecentOrdersTable`, `RecentProductsTable` |
| `StatsCard` | SC | `src/components/admin/dashboard/stats-card.tsx` | Single KPI metric card (e.g., pending orders, low stock, revenue). | `{ title: string; value: string \| number; description?: string; iconName?: string }` | `Card`, Lucide icon |
| `RecentOrdersTable` | SC | `src/components/admin/dashboard/recent-orders-table.tsx` | Compact table linking to latest COD orders. | `{ orders: Order[] }` | `Table`, `OrderStatusBadge`, `Link` |
| `RecentProductsTable` | SC | `src/components/admin/dashboard/recent-products-table.tsx` | Compact list of recently updated or low-stock products. | `{ products: ProductSummary[] }` | `Table`, `Badge`, `Link` |
| `SalesOverview` | CC | `src/components/admin/dashboard/sales-overview.tsx` | Future revenue/order trend chart (deferred until real order volume exists). | `{ series: { date: string; total: number; orders: number }[] }` | `Card` (chart library TBD in Phase 7+) |

### C. Product Management (`src/components/admin/products/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `ProductsTable` | CC | `src/components/admin/products/products-table.tsx` | Paginated admin catalog table with search, status badge, stock summary, and edit actions. | `{ data: PaginatedResult<Product>; onSearchChange?: (q: string) => void }` | `Table`, `Badge`, `DropdownMenu`, `Button` |
| `ProductForm` | CC | `src/components/admin/products/product-form.tsx` | Create/edit product orchestrator with React Hook Form + Zod. | `{ initialProduct?: Product; categories: Category[]; onSubmit: (values: ProductFormValues) => Promise<void> }` | `Form`, sub-form sections below |
| `ProductBasicInformation` | CC | `src/components/admin/products/product-basic-information.tsx` | Name (`ar`/`en?`), slug, category selector, descriptions, and physical specs. | `{ control: Control<ProductFormValues>; categories: Category[] }` | `FormField`, `Input`, `Select` |
| `ProductPricingForm` | CC | `src/components/admin/products/product-pricing-form.tsx` | Original price and optional discounted price inputs (EGP). | `{ control: Control<ProductFormValues> }` | `FormField`, `Input` |
| `ProductImagesUploader` | CC | `src/components/admin/products/product-images-uploader.tsx` | Multi-image upload, reorder, alt text, and primary image selector (Supabase Storage in Phase 7). | `{ images: ProductImage[]; onChange: (images: ProductImage[]) => void }` | Upload dropzone, `Button`, `next/image` |
| `ProductVariantsForm` | CC | `src/components/admin/products/product-variants-form.tsx` | Dynamic color/size variant rows (SKU, hex, optional price override, default flag). | `{ control: Control<ProductFormValues> }` | `useFieldArray`, `Input`, `Button` |
| `ProductInventoryForm` | CC | `src/components/admin/products/product-inventory-form.tsx` | Per-variant stock quantity and low-stock threshold inputs. | `{ control: Control<ProductFormValues> }` | `FormField`, `Input` |
| `ProductStatusControl` | CC | `src/components/admin/products/product-status-control.tsx` | Status (`draft \| active \| archived`) and featured/new-arrival/best-seller flags. | `{ control: Control<ProductFormValues> }` | `Select`, toggle controls |

### D. Category Management (`src/components/admin/categories/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `CategoriesTable` | CC | `src/components/admin/categories/categories-table.tsx` | Lists categories with sort order, active/featured badges, and edit/delete actions. | `{ categories: Category[]; onEdit: (cat: Category) => void }` | `Table`, `Badge`, `Button`, `DropdownMenu` |
| `CategoryForm` | CC | `src/components/admin/categories/category-form.tsx` | Create/edit category dialog or form with Zod validation. | `{ initialCategory?: Category; parentOptions: Category[]; onSubmit: (values: CategoryFormValues) => Promise<void> }` | `Form`, `Input`, `Select`, `Button` |

### E. Order Management (`src/components/admin/orders/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `OrdersTable` | CC | `src/components/admin/orders/orders-table.tsx` | Admin orders table with status filter, order number search, COD total, and detail links. | `{ data: PaginatedResult<Order> }` | `Table`, `OrderStatusBadge`, `Link` |
| `OrderStatusBadge` | SC | `src/components/admin/orders/order-status-badge.tsx` | Semantic status pill mapped from `ORDER_STATUS_LABELS`. | `{ status: OrderStatus; locale?: Locale }` | `Badge`, `@/lib/constants` |
| `OrderDetails` | SC | `src/components/admin/orders/order-details.tsx` | Order detail page composition uniting customer info, items, totals, and controls. | `{ order: Order }` | `CustomerDetails`, `OrderItems`, `OrderStatusControl`, `WhatsAppContactButton`, `PrintOrderButton` |
| `CustomerDetails` | SC | `src/components/admin/orders/customer-details.tsx` | Displays customer phone numbers, optional email, Egyptian delivery address, and notes. | `{ customer: Customer; shippingAddress: Address }` | `Card`, `Separator` |
| `OrderItems` | SC | `src/components/admin/orders/order-items.tsx` | Immutable line-item snapshot table with subtotal, shipping fee, and grand total. | `{ items: OrderItem[]; subtotal: number; shippingFee: number; discountTotal: number; total: number }` | `Table`, `Card`, `Separator` |
| `OrderStatusControl` | CC | `src/components/admin/orders/order-status-control.tsx` | Controlled status updater enforcing allowed transitions via Server Action. | `{ orderId: string; currentStatus: OrderStatus }` | `Select`, `Button`, future `sonner` toast |
| `WhatsAppContactButton` | SC/CC | `src/components/shared/whatsapp-contact-button.tsx` | Opens `https://wa.me/{phone}?text={encoded}` deep link (no WhatsApp Business API). | `{ phone: string; message?: string; label?: string }` | `Button`, `MessageCircle` icon |
| `PrintOrderButton` | CC | `src/components/admin/orders/print-order-button.tsx` | Optional packing-slip print trigger (`window.print()`). | `{ label?: string }` | `Button`, `Printer` icon |

### F. Settings (`src/components/admin/settings/`)

| Component | Type | File Location | Responsibility | Expected Props | Children / Dependencies |
| --- | --- | --- | --- | --- | --- |
| `StoreSettingsForm` | CC | `src/components/admin/settings/store-settings-form.tsx` | Manages store name, tagline, announcement bar, and order notification email. | `{ initialSettings: StoreSettings }` | `Form`, `Input`, `Button` |
| `ShippingSettingsForm` | CC | `src/components/admin/settings/shipping-settings-form.tsx` | Manages Egyptian governorate shipping zones, flat rates, and free-shipping thresholds. | `{ zones: ShippingZone[] }` | `Form`, `Table`, `Input`, `Button` |
| `ContactSettingsForm` | CC | `src/components/admin/settings/contact-settings-form.tsx` | Manages support phone, WhatsApp number, email, business hours, and social links. | `{ initialContact: ContactSettings }` | `Form`, `Input`, `Button` |
