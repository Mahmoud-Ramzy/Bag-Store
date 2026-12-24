/**
 * Environment variable documentation and safe access placeholders.
 *
 * Security rules:
 * - NEVER hardcode secrets, API keys, or service-role credentials in source code.
 * - NEVER expose server-only variables (without NEXT_PUBLIC_ prefix) to Client Components.
 * - Validate required variables with Zod in Phase 6 when Supabase & email are wired up.
 *
 * Runtime: Server-side helper for private vars; public vars are safe everywhere.
 */

export const publicEnv = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // TODO (Phase 6): Enable and validate when connecting Supabase.
  supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
  supabaseAnonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
} as const;

export function getServerEnv() {
  // Guard against accidental client-side invocation.
  if (typeof window !== "undefined") {
    throw new Error("getServerEnv() must only be called on the server.");
  }

  return {
    // TODO (Phase 6): Validate SUPABASE_SERVICE_ROLE_KEY strictly for trusted server ops.
    supabaseServiceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY,
    // TODO (Phase 8): Configure transactional email provider API key and sender address.
    emailApiKey: process.env.EMAIL_API_KEY,
    emailFromAddress: process.env.EMAIL_FROM_ADDRESS,
    orderNotificationEmail: process.env.ORDER_NOTIFICATION_EMAIL,
  } as const;
}
