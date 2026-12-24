/**
 * Order management domain models.
 *
 * Runtime: Type-only module.
 */

import type { CurrencyCode, ISODateString, LocalizedText, UUID } from "./common";
import type { Address, Customer } from "./customer";

/** Lifecycle states for an order from placement through fulfillment or return. */
export type OrderStatus =
  | "pending"
  | "confirmed"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled"
  | "returned";

/**
 * Supported payment methods.
 * Initial launch supports Cash on Delivery ("cod") only.
 * Structured as a union to allow adding online gateways cleanly in a future phase.
 */
export type PaymentMethod = "cod";

/**
 * Immutable line-item snapshot captured at order placement time.
 * Preserves historical product names, SKU, variant details, and pricing even if
 * the catalog product is later edited or deleted.
 */
export interface OrderItem {
  id: UUID;
  orderId: UUID;
  productId: UUID | null;
  variantId: UUID | null;
  skuSnapshot: string;
  nameSnapshot: LocalizedText;
  colorNameSnapshot: LocalizedText;
  sizeSnapshot?: string | null;
  imageUrlSnapshot?: string;
  /** Unit price at the exact time the order was placed. */
  unitPriceSnapshot: number;
  /** Original (pre-discount) unit price at purchase time. */
  originalUnitPriceSnapshot: number;
  quantity: number;
  /** unitPriceSnapshot * quantity */
  lineTotal: number;
}

/** Customer order record including immutable pricing and address snapshots. */
export interface Order {
  id: UUID;
  /** Human-readable unique order reference (e.g. "ORD-2026-0001"). */
  orderNumber: string;
  customer: Customer;
  shippingAddress: Address;
  items: OrderItem[];
  currency: CurrencyCode;
  subtotal: number;
  shippingFee: number;
  discountTotal: number;
  total: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  customerNotes?: string;
  adminNotes?: string;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
