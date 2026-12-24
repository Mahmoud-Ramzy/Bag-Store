/**
 * Transactional email notification client placeholder.
 *
 * TODO (Phase 8):
 * - Select email provider (e.g. Resend) and install its SDK.
 * - Implement order confirmation (customer) and new-order alert (admin) senders.
 * - Keep email templates decoupled from order creation logic so failures can be
 *   logged/retried without rolling back valid COD orders.
 *
 * Dependencies (future): email provider SDK, @/config/env, @/types
 * Runtime: Server-only (Route Handlers / Server Actions).
 */

export function sendTransactionalEmail(): never {
  throw new Error(
    "Email notification client is not configured yet. Implement in Phase 8."
  );
}
