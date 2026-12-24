/**
 * Product catalog / discovery route (`/products`).
 *
 * TODO (Phase 3):
 * - Parse `searchParams` (filters, sort, pagination) as a Promise (Next.js 16).
 * - Render ProductFilters / FilterDrawer, SortSelect, ProductCount, and ProductGrid.
 * - Query `productsService.list(filters)` in Phase 6.
 *
 * Runtime: Server Component.
 */

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Products Catalog Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 3 (product listing, filtering, sorting, and pagination).
      </p>
    </section>
  );
}
