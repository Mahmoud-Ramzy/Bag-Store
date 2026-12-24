/**
 * Order confirmation route (`/order-success`).
 *
 * TODO (Phase 5 & Phase 6):
 * - Display verified order reference number, COD summary, and WhatsApp support link.
 * - Never expose sensitive customer details solely via an unguessable-free query param.
 *
 * Runtime: Server Component.
 */

export default function OrderSuccessPage() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <h1 className="text-2xl font-semibold tracking-tight">
        Order Confirmation Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 5 (post-checkout confirmation view).
      </p>
    </section>
  );
}
