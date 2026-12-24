/**
 * Order management service contract.
 *
 * TODO (Phase 6):
 * - Implement transactional COD order creation on the server:
 *   1. Validate customer & address input with Zod.
 *   2. Re-fetch authoritative product/variant prices and stock from PostgreSQL.
 *   3. Recompute shipping fee from `shippingService.calculateRate()`.
 *   4. Persist order + immutable `order_items` snapshots + decrement variant stock atomically.
 *   5. Trigger email notifications asynchronously (Phase 8).
 * - Implement admin order listing, detail lookup, and validated status transitions.
 *
 * Dependencies (future): @/lib/supabase/server, @/services/shipping.service, @/types
 * Runtime: Server-only data access layer.
 */

import type { Order, OrderStatus, PaginatedResult } from "@/types";

export interface OrderListFilters {
  status?: OrderStatus;
  query?: string;
  page?: number;
  pageSize?: number;
}

export interface OrdersService {
  list(filters?: OrderListFilters): Promise<PaginatedResult<Order>>;
  getById(id: string): Promise<Order | null>;
  getByOrderNumber(orderNumber: string): Promise<Order | null>;
  updateStatus(id: string, nextStatus: OrderStatus): Promise<Order>;
}

export const ordersService: OrdersService = {
  async list() {
    throw new Error("ordersService.list is not implemented yet.");
  },
  async getById() {
    throw new Error("ordersService.getById is not implemented yet.");
  },
  async getByOrderNumber() {
    throw new Error("ordersService.getByOrderNumber is not implemented yet.");
  },
  async updateStatus() {
    throw new Error("ordersService.updateStatus is not implemented yet.");
  },
};
