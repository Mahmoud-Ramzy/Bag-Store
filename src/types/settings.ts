/**
 * Store settings and admin profile domain models.
 *
 * Runtime: Type-only module.
 */

import type { CurrencyCode, ISODateString, Locale, LocalizedText, UUID } from "./common";
import type { PaymentMethod } from "./order";

/** Brand social media links used in footer, contact page, and metadata. */
export interface SocialLinks {
  instagram?: string;
  facebook?: string;
  tiktok?: string;
  whatsapp?: string;
}

/** Public-facing store contact information. */
export interface ContactSettings {
  phone?: string;
  /** WhatsApp number in international format without "+" (e.g. "2010XXXXXXXX"). */
  whatsappNumber?: string;
  supportEmail?: string;
  businessHours?: LocalizedText;
  address?: LocalizedText;
  socialLinks: SocialLinks;
}

/** Global single-vendor store configuration managed via the admin dashboard. */
export interface StoreSettings {
  id: UUID;
  storeName: LocalizedText;
  tagline?: LocalizedText;
  logoUrl?: string;
  faviconUrl?: string;
  defaultLocale: Locale;
  currency: CurrencyCode;
  enabledPaymentMethods: PaymentMethod[];
  announcementBar?: {
    enabled: boolean;
    text: LocalizedText;
    linkUrl?: string;
  };
  contact: ContactSettings;
  orderNotificationEmail?: string;
  updatedAt: ISODateString;
}

/** Role level for authenticated admin dashboard users. */
export type AdminRole = "owner" | "manager" | "staff";

/** Admin user profile linked to Supabase Auth user ID (future). */
export interface AdminProfile {
  id: UUID;
  authUserId: UUID;
  fullName: string;
  email: string;
  role: AdminRole;
  isActive: boolean;
  lastSignInAt?: ISODateString | null;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
