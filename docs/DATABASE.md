# Planned Database Schema & Relationships

> **Status:** Planning document only. No database tables, migrations, or Supabase connections exist yet. Implementation is scheduled for **Phase 6**.

Target platform: **Supabase (PostgreSQL + Authentication + Storage + Row Level Security)**.

---

## 1. Entity Relationship Diagram

```mermaid
erDiagram
    CATEGORIES ||--o{ CATEGORIES : "parent_id (optional)"
    CATEGORIES ||--o{ PRODUCTS : "has"
    COLLECTIONS }o--o{ PRODUCTS : "product_collections"
    PRODUCTS ||--o{ PRODUCT_IMAGES : "has"
    PRODUCTS ||--o{ PRODUCT_VARIANTS : "has"
    PRODUCT_VARIANTS ||--o{ PRODUCT_IMAGES : "optional variant link"
    CUSTOMERS ||--o{ ORDERS : "places (optional guest link)"
    ORDERS ||--|{ ORDER_ITEMS : "contains snapshots"
    PRODUCTS ||--o{ ORDER_ITEMS : "nullable historical ref"
    PRODUCT_VARIANTS ||--o{ ORDER_ITEMS : "nullable historical ref"
    SHIPPING_ZONES {
        uuid id PK
        jsonb name
        text[] governorates
        numeric flat_rate
        numeric free_shipping_threshold
        int estimated_days_min
        int estimated_days_max
        boolean is_active
    }
    STORE_SETTINGS {
        uuid id PK
        jsonb store_name
        text default_locale
        text currency
        text[] enabled_payment_methods
        jsonb announcement_bar
        jsonb contact
        text order_notification_email
    }
    ADMIN_PROFILES {
        uuid id PK
        uuid auth_user_id UK
        text full_name
        text email
        text role
        boolean is_active
    }
```

---

## 2. Planned Tables

### `categories`
Stores hierarchical product categories (bags, totes, crossbody, accessories, etc.).
- `id` (`uuid`, PK)
- `slug` (`text`, UNIQUE, NOT NULL)
- `name` (`jsonb`, `{ ar, en? }`)
- `description` (`jsonb`, nullable)
- `image_url`, `image_alt` (`text` / `jsonb`, nullable)
- `parent_id` (`uuid`, FK -> `categories.id`, nullable)
- `sort_order` (`int`, default 0)
- `is_active`, `is_featured` (`boolean`)
- `seo_title`, `seo_description` (`jsonb`, nullable)
- `created_at`, `updated_at` (`timestamptz`)

### `collections` & `product_collections`
Curated merchandising groupings independent of the category tree.
- `collections`: `id`, `slug` (UNIQUE), `name` (`jsonb`), `description` (`jsonb`), `banner_image_url`, `is_active`, `sort_order`, timestamps.
- `product_collections`: composite PK `(product_id, collection_id)`.

### `products`
Core catalog entries.
- `id` (`uuid`, PK)
- `slug` (`text`, UNIQUE, NOT NULL)
- `name`, `short_description`, `description` (`jsonb`)
- `category_id` (`uuid`, FK -> `categories.id`)
- `status` (`text` CHECK: `'draft' | 'active' | 'archived'`)
- `currency` (`text`, default `'EGP'`)
- `original_price` (`numeric(12,2)`, CHECK `>= 0`)
- `discounted_price` (`numeric(12,2)`, nullable, CHECK `>= 0 AND <= original_price`)
- `specifications` (`jsonb` — material, lining, closure, strap, dimensions_cm, weight_grams, care, origin)
- `is_featured`, `is_new_arrival`, `is_best_seller` (`boolean`)
- `seo_title`, `seo_description` (`jsonb`, nullable)
- `created_at`, `updated_at` (`timestamptz`)

### `product_variants`
Sellable SKU level (color + optional size + per-variant stock).
- `id` (`uuid`, PK)
- `product_id` (`uuid`, FK -> `products.id` ON DELETE CASCADE)
- `sku` (`text`, UNIQUE, NOT NULL)
- `color_key` (`text`), `color_name` (`jsonb`), `color_hex` (`text`)
- `size` (`text`, nullable)
- `price_override`, `compare_at_price_override` (`numeric(12,2)`, nullable)
- `stock_quantity` (`int`, CHECK `>= 0`)
- `low_stock_threshold` (`int`, default 5)
- `is_available`, `is_default` (`boolean`)
- `created_at`, `updated_at` (`timestamptz`)

### `product_images`
Ordered images referencing Supabase Storage public bucket paths.
- `id` (`uuid`, PK)
- `product_id` (`uuid`, FK -> `products.id` ON DELETE CASCADE)
- `variant_id` (`uuid`, FK -> `product_variants.id` ON DELETE SET NULL, nullable)
- `url` (`text`, NOT NULL)
- `alt` (`jsonb`)
- `sort_order` (`int`, default 0)
- `is_primary` (`boolean`, default false)

### `customers` (optional lookup / CRM snapshot)
Supports repeat customer recognition by phone/email without requiring storefront customer accounts at launch.
- `id` (`uuid`, PK)
- `full_name`, `phone`, `secondary_phone`, `email`
- `default_address` (`jsonb`)
- `created_at`, `updated_at` (`timestamptz`)

### `orders`
COD order records with immutable pricing and shipping address snapshots.
- `id` (`uuid`, PK)
- `order_number` (`text`, UNIQUE, NOT NULL — e.g. `ORD-2026-0001`)
- `customer_id` (`uuid`, FK -> `customers.id`, nullable)
- `customer_snapshot` (`jsonb` — fullName, phone, secondaryPhone, email)
- `shipping_address_snapshot` (`jsonb` — governorate, city, streetAddress, buildingOrFloor, apartment, landmark, postalCode)
- `currency` (`text`, default `'EGP'`)
- `subtotal`, `shipping_fee`, `discount_total`, `total` (`numeric(12,2)`)
- `payment_method` (`text` CHECK: `'cod'`)
- `status` (`text` CHECK: `'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned'`)
- `customer_notes`, `admin_notes` (`text`, nullable)
- `created_at`, `updated_at` (`timestamptz`)

### `order_items`
Immutable line-item snapshots captured at purchase time.
- `id` (`uuid`, PK)
- `order_id` (`uuid`, FK -> `orders.id` ON DELETE CASCADE)
- `product_id` (`uuid`, FK -> `products.id` ON DELETE SET NULL, nullable)
- `variant_id` (`uuid`, FK -> `product_variants.id` ON DELETE SET NULL, nullable)
- `sku_snapshot` (`text`, NOT NULL)
- `name_snapshot` (`jsonb`, NOT NULL)
- `color_name_snapshot` (`jsonb`, NOT NULL)
- `size_snapshot` (`text`, nullable)
- `image_url_snapshot` (`text`, nullable)
- `unit_price_snapshot` (`numeric(12,2)`, NOT NULL)
- `original_unit_price_snapshot` (`numeric(12,2)`, NOT NULL)
- `quantity` (`int`, CHECK `> 0`)
- `line_total` (`numeric(12,2)`, NOT NULL)

### `shipping_zones`
Configurable shipping fees covering Egypt's 27 governorates.

### `store_settings`
Single-row configuration table for brand metadata, announcement bar, contact info, WhatsApp number, and order notification recipient.

### `admin_profiles`
Maps `auth.users(id)` (Supabase Auth) to admin role (`owner | manager | staff`) and active state.

---

## 3. Data Integrity & Atomicity

- **Order creation RPC / Transaction:** Creating an order, inserting `order_items` snapshots, and decrementing `product_variants.stock_quantity` MUST execute inside a single PostgreSQL transaction (e.g., Supabase RPC function) using conditional stock checks (`stock_quantity >= requested_qty`) to prevent overselling.
- **Historical pricing safety:** `order_items` always stores price and name snapshots, and references to `products`/`product_variants` use `ON DELETE SET NULL` so catalog edits never corrupt order history.
- **Price unit decision:** Confirm whether prices remain `numeric(12,2)` EGP or integer piasters (`bigint`) before writing the first migration in Phase 6.

---

## 4. Planned Row Level Security (RLS) Strategy

- Enable RLS on **every** table.
- **Public (`anon`):** `SELECT` only on active `categories`, active `collections`, active `products`, `product_variants`, `product_images`, active `shipping_zones`, and public projection of `store_settings`.
- **Orders & customers:** NO public `SELECT`, `UPDATE`, or `DELETE`. Order creation goes exclusively through the validated server endpoint (`/api/orders`) using transactional server authority.
- **Admins (`authenticated` with active `admin_profiles` row):** Full CRUD scoped by role (`owner` can manage settings & admin profiles; `manager`/`staff` manage catalog & orders).
- **Storage buckets:** Public read for `product-images` and `store-assets`; authenticated admin-only upload/delete.
