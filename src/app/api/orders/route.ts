/**
 * Orders API Route Handler placeholder (`/api/orders`).
 *
 * NOTE (Next.js 16): Do NOT export `runtime = "nodejs"` or `runtime = "edge"`
 * because `cacheComponents: true` is enabled in `next.config.ts`. Route Handlers
 * run on the Node.js runtime by default.
 *
 * TODO (Phase 6):
 * - POST `/api/orders`: Validate COD checkout payload with Zod, re-fetch
 *   authoritative variant prices/stock from Supabase, compute shipping fee
 *   server-side, atomically persist order + order_items + decrement inventory,
 *   trigger email notification (Phase 8), and return 201 with order number.
 * - GET `/api/orders`: Restrict strictly to authenticated admin sessions (RLS + role check).
 *
 * Runtime: Server-side Route Handler (Node.js).
 */

import { NextResponse } from "next/server";

export async function POST() {
  return NextResponse.json(
    {
      success: false,
      error: {
        code: "NOT_IMPLEMENTED",
        message: "Order submission API is scaffolded only and will be implemented in Phase 6.",
      },
    },
    { status: 501 }
  );
}
