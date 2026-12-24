/**
 * Admin route segment layout (`/admin/*`).
 *
 * TODO (Phase 7):
 * - Split authenticated routes under an `admin/(dashboard)/` route group so
 *   `/admin/login` renders without the sidebar/header shell.
 * - Verify authenticated Supabase admin session and role on the server before
 *   rendering dashboard content or exposing admin data.
 * - Compose AdminSidebar, AdminHeader, AdminMobileNavigation, and AdminBreadcrumbs.
 *
 * Runtime: Server Component.
 */

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-dvh bg-background">
      {/* TODO (Phase 7): Admin shell (sidebar + header) for authenticated views */}
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {children}
      </main>
    </div>
  );
}
