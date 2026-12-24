/**
 * Storefront search results route (`/search`).
 *
 * TODO (Phase 3):
 * - Read query and filter parameters from async `searchParams` (wrapped in
 *   Suspense as required by Next.js 16 Cache Components when accessing dynamic data).
 * - Render SearchInput, SearchResults, and ProductFilters.
 *
 * Runtime: Server Component.
 */

export default function SearchPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Search Results Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 3 (full-text search and filtering).
      </p>
    </section>
  );
}
