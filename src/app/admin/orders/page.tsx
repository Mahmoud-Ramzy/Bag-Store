/**
 * Admin order management route (`/admin/orders`).
 *
 * TODO (Phase 7):
 * - Render OrdersTable with status filtering and search.
 * - Add order detail sub-route (`[id]/page.tsx`) with OrderDetails, CustomerDetails,
 *   OrderItems, OrderStatusControl, WhatsAppContactButton, and optional PrintOrderButton.
 *
 * Runtime: Server Component.
 */

export default function AdminOrdersPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">
        Admin Orders Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Order processing and status management planned for Phase 7.
      </p>
    </section>
  );
}
