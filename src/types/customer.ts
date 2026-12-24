/**
 * Customer and Egyptian shipping address domain models.
 *
 * Runtime: Type-only module.
 */

import type { ISODateString, UUID } from "./common";

/**
 * Egyptian governorates supported for initial Cash on Delivery fulfillment.
 * Kept as a string union so shipping zones and checkout forms share a strict contract.
 */
export type EgyptianGovernorate =
  | "cairo"
  | "giza"
  | "alexandria"
  | "qalyubia"
  | "dakahlia"
  | "sharqia"
  | "gharbia"
  | "monufia"
  | "beheira"
  | "kafr_el_sheikh"
  | "damietta"
  | "port_said"
  | "ismailia"
  | "suez"
  | "fayoum"
  | "beni_suef"
  | "minya"
  | "assiut"
  | "sohag"
  | "qena"
  | "luxor"
  | "aswan"
  | "red_sea"
  | "new_valley"
  | "matrouh"
  | "north_sinai"
  | "south_sinai";

/** Delivery address tailored for Egypt (governorate, city/area, street details, landmark). */
export interface Address {
  governorate: EgyptianGovernorate;
  city: string;
  streetAddress: string;
  buildingOrFloor?: string;
  apartment?: string;
  landmark?: string;
  postalCode?: string;
}

/** Guest or registered customer snapshot associated with an order. */
export interface Customer {
  id?: UUID;
  fullName: string;
  phone: string;
  secondaryPhone?: string;
  email?: string;
  address: Address;
  notes?: string;
  createdAt?: ISODateString;
}
