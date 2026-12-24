/**
 * Admin login route (`/admin/login`).
 *
 * TODO (Phase 7):
 * - Implement Supabase Auth email/password sign-in form with React Hook Form + Zod.
 * - Redirect authenticated admin users to `/admin`.
 * - Enforce rate limiting and avoid exposing account existence details.
 *
 * Runtime: Server Component rendering a future Client login form.
 */

export default function AdminLoginPage() {
  return (
    <section>
      <h1 className="text-2xl font-semibold tracking-tight">
        Admin Login Placeholder
      </h1>
      <p className="mt-2 text-sm text-muted-foreground">
        Authentication with Supabase Auth is planned for Phase 7.
      </p>
    </section>
  );
}
