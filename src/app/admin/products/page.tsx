/**
 * Admin product management route (`/admin/products`).
 *
 * TODO (Phase 7):
 * - Render ProductsTable with search, status filter, and pagination.
 * - Add create/edit sub-routes (`new/page.tsx`, `[id]/page.tsx`) using ProductForm
 *   and Supabase Storage image uploader.
 *
 * Runtime: Server Component.
 */

export default function AdminProductsPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">
        Admin Products Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Product and inventory management planned for Phase 7.
      </p>
    </section>
  );
}
