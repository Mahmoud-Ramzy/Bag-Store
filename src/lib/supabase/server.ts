/**
 * Supabase server client placeholder.
 *
 * TODO (Phase 6):
 * - Install `@supabase/supabase-js` and `@supabase/ssr`.
 * - Implement cookie-aware `createServerClient()` using `cookies()` from `next/headers`.
 * - Use a separate restricted helper only for trusted server-side admin operations
 *   requiring `SUPABASE_SERVICE_ROLE_KEY`.
 *
 * Dependencies (future): @supabase/ssr, next/headers, @/config/env
 * Runtime: Server Components, Server Actions, and Route Handlers only.
 */

export function createSupabaseServerClient(): never {
  throw new Error(
    "Supabase server client is not configured yet. Implement in Phase 6."
  );
}
