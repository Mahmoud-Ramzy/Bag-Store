/**
 * Admin dashboard overview route (`/admin`).
 *
 * TODO (Phase 7):
 * - Compose DashboardOverview, StatsCard grid, RecentOrdersTable,
 *   RecentProductsTable, and optional SalesOverview.
 * - Guard with server-side admin session verification.
 *
 * Runtime: Server Component.
 */

export default function AdminDashboardPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">
        Admin Dashboard Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Planned for Phase 7 (KPI cards, recent orders, inventory alerts).
      </p>
    </section>
  );
}
