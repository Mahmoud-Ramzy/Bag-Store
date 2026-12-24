/**
 * Shopping cart domain models (client-side state contract before order creation).
 *
 * Runtime: Type-only module.
 *
 * Security note: Prices stored in cart state are for display only.
 * The server MUST always recompute prices, discounts, shipping fees, and totals
 * from authoritative database records when creating an order.
 */

import type { CurrencyCode, ISODateString, LocalizedText, UUID } from "./common";
import type { ProductColorOption } from "./product";

/** Single line item inside the customer's cart. */
export interface CartItem {
  /** Composite client identifier (e.g. `${productId}:${variantId}`). */
  id: string;
  productId: UUID;
  variantId: UUID;
  slug: string;
  sku: string;
  name: LocalizedText;
  imageUrl?: string;
  color: ProductColorOption;
  size?: string | null;
  unitPrice: number;
  originalPrice: number;
  quantity: number;
  /** Latest known stock snapshot for UI quantity capping. */
  maxQuantity: number;
}

/** Complete cart state snapshot. */
export interface Cart {
  items: CartItem[];
  currency: CurrencyCode;
  itemCount: number;
  subtotal: number;
  updatedAt: ISODateString;
}
