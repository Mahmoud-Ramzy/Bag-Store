/**
 * Category listing route (`/categories/[slug]`).
 *
 * TODO (Phase 3):
 * - Resolve `slug` from async `params`.
 * - Fetch category metadata and filtered product list via services (Phase 6).
 * - Reuse ProductFilters, SortSelect, and ProductGrid from `@/components/store/products`.
 *
 * Runtime: Server Component.
 */

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Category Page Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Category slug: <code>{slug}</code> — planned for Phase 3.
      </p>
    </section>
  );
}
