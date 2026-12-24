/**
 * Temporary site configuration and locale metadata.
 *
 * TODO: Replace placeholder brand name, description, and URL once the client
 * finalizes the brand identity.
 *
 * Runtime: Safe for both Server and Client Components (no secrets).
 */

import type { CurrencyCode, Locale, TextDirection } from "@/types";

export interface SiteConfig {
  /** Temporary neutral brand name placeholder (replace before launch). */
  name: string;
  nameAr: string;
  description: string;
  descriptionAr: string;
  url: string;
  defaultLocale: Locale;
  supportedLocales: readonly Locale[];
  localeDirections: Record<Locale, TextDirection>;
  currency: CurrencyCode;
}

export const siteConfig: SiteConfig = {
  name: "Storefront",
  nameAr: "المتجر",
  description: "Premium bags and fashion accessories store (Egypt).",
  descriptionAr: "متجر متخصص في الحقائب والإكسسوارات العصرية في مصر.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  defaultLocale: "ar",
  supportedLocales: ["ar", "en"],
  localeDirections: {
    ar: "rtl",
    en: "ltr",
  },
  currency: "EGP",
};
