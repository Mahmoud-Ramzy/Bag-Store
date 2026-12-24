/**
 * Shipping zone and rate domain models (initial scope: Egyptian governorates).
 *
 * Runtime: Type-only module.
 */

import type { CurrencyCode, ISODateString, LocalizedText, UUID } from "./common";
import type { EgyptianGovernorate } from "./customer";

/** Configurable shipping fee rule covering one or more Egyptian governorates. */
export interface ShippingZone {
  id: UUID;
  name: LocalizedText;
  governorates: EgyptianGovernorate[];
  currency: CurrencyCode;
  flatRate: number;
  freeShippingThreshold?: number | null;
  estimatedDaysMin: number;
  estimatedDaysMax: number;
  isActive: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/** Computed shipping fee quote returned during checkout. */
export interface ShippingRateQuote {
  zoneId: UUID;
  governorate: EgyptianGovernorate;
  currency: CurrencyCode;
  fee: number;
  isFreeShipping: boolean;
  estimatedDaysMin: number;
  estimatedDaysMax: number;
}
