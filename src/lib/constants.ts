/**
 * Application-wide immutable constants shared across storefront, admin, and services.
 *
 * Runtime: Safe for both Server and Client Components.
 */

import type { CurrencyCode, EgyptianGovernorate, Locale, LocalizedText, OrderStatus, PaymentMethod } from "@/types";

export const DEFAULT_LOCALE: Locale = "ar";
export const DEFAULT_CURRENCY: CurrencyCode = "EGP";

export const DEFAULT_PAGE_SIZE = 12;
export const ADMIN_PAGE_SIZE = 20;

export const PAYMENT_METHODS: readonly PaymentMethod[] = ["cod"] as const;

export const ORDER_STATUSES: readonly OrderStatus[] = [
  "pending",
  "confirmed",
  "processing",
  "shipped",
  "delivered",
  "cancelled",
  "returned",
] as const;

export const ORDER_STATUS_LABELS: Record<OrderStatus, LocalizedText> = {
  pending: { ar: "قيد الانتظار", en: "Pending" },
  confirmed: { ar: "تم التأكيد", en: "Confirmed" },
  processing: { ar: "جاري التجهيز", en: "Processing" },
  shipped: { ar: "تم الشحن", en: "Shipped" },
  delivered: { ar: "تم التوصيل", en: "Delivered" },
  cancelled: { ar: "ملغي", en: "Cancelled" },
  returned: { ar: "مرتجع", en: "Returned" },
};

/**
 * Egyptian governorates with localized display names for checkout and shipping zones.
 */
export const EGYPTIAN_GOVERNORATES: readonly {
  value: EgyptianGovernorate;
  label: LocalizedText;
}[] = [
  { value: "cairo", label: { ar: "القاهرة", en: "Cairo" } },
  { value: "giza", label: { ar: "الجيزة", en: "Giza" } },
  { value: "alexandria", label: { ar: "الإسكندرية", en: "Alexandria" } },
  { value: "qalyubia", label: { ar: "القليوبية", en: "Qalyubia" } },
  { value: "dakahlia", label: { ar: "الدقهلية", en: "Dakahlia" } },
  { value: "sharqia", label: { ar: "الشرقية", en: "Sharqia" } },
  { value: "gharbia", label: { ar: "الغربية", en: "Gharbia" } },
  { value: "monufia", label: { ar: "المنوفية", en: "Monufia" } },
  { value: "beheira", label: { ar: "البحيرة", en: "Beheira" } },
  { value: "kafr_el_sheikh", label: { ar: "كفر الشيخ", en: "Kafr El Sheikh" } },
  { value: "damietta", label: { ar: "دمياط", en: "Damietta" } },
  { value: "port_said", label: { ar: "بورسعيد", en: "Port Said" } },
  { value: "ismailia", label: { ar: "الإسماعيلية", en: "Ismailia" } },
  { value: "suez", label: { ar: "السويس", en: "Suez" } },
  { value: "fayoum", label: { ar: "الفيوم", en: "Fayoum" } },
  { value: "beni_suef", label: { ar: "بني سويف", en: "Beni Suef" } },
  { value: "minya", label: { ar: "المنيا", en: "Minya" } },
  { value: "assiut", label: { ar: "أسيوط", en: "Assiut" } },
  { value: "sohag", label: { ar: "سوهاج", en: "Sohag" } },
  { value: "qena", label: { ar: "قنا", en: "Qena" } },
  { value: "luxor", label: { ar: "الأقصر", en: "Luxor" } },
  { value: "aswan", label: { ar: "أسوان", en: "Aswan" } },
  { value: "red_sea", label: { ar: "البحر الأحمر", en: "Red Sea" } },
  { value: "new_valley", label: { ar: "الوادي الجديد", en: "New Valley" } },
  { value: "matrouh", label: { ar: "مطروح", en: "Matrouh" } },
  { value: "north_sinai", label: { ar: "شمال سيناء", en: "North Sinai" } },
  { value: "south_sinai", label: { ar: "جنوب سيناء", en: "South Sinai" } },
] as const;

/**
 * Planned cache tags for Next.js 16 Cache Components (`cacheTag` / `revalidateTag`).
 * Used when live Supabase queries are introduced in Phase 6.
 */
export const CACHE_TAGS = {
  products: "products",
  categories: "categories",
  collections: "collections",
  shippingZones: "shipping-zones",
  storeSettings: "store-settings",
} as const;
