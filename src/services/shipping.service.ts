/**
 * Shipping zone and fee calculation service contract (Egypt governorates).
 *
 * TODO (Phase 6):
 * - Implement zone lookup and rate calculation from Supabase `shipping_zones`.
 * - Apply free-shipping thresholds server-side before order totals are finalized.
 *
 * Dependencies (future): @/lib/supabase/server, @/lib/constants, @/types
 * Runtime: Server-only data access layer.
 */

import type { EgyptianGovernorate, ShippingRateQuote, ShippingZone } from "@/types";

export interface ShippingService {
  listActiveZones(): Promise<ShippingZone[]>;
  calculateRate(
    governorate: EgyptianGovernorate,
    subtotal: number
  ): Promise<ShippingRateQuote>;
}

export const shippingService: ShippingService = {
  async listActiveZones() {
    throw new Error("shippingService.listActiveZones is not implemented yet.");
  },
  async calculateRate() {
    throw new Error("shippingService.calculateRate is not implemented yet.");
  },
};
