/**
 * Collection listing route (`/collections/[slug]`).
 *
 * TODO (Phase 3):
 * - Resolve `slug` from async `params`.
 * - Display collection header banner and filtered product grid.
 *
 * Runtime: Server Component.
 */

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Collection Page Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Collection slug: <code>{slug}</code> — planned for Phase 3.
      </p>
    </section>
  );
}
