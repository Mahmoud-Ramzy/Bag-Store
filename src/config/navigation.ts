/**
 * Centralized navigation, announcement, and footer configuration for storefront and admin.
 *
 * TODO (Phase 6): Replace temporary static entries with dynamic category, collection,
 * and store settings records from Supabase.
 *
 * Runtime: Safe for both Server and Client Components (no secrets).
 */

import type { LocalizedText } from "@/types";

export interface NavItem {
  label: LocalizedText;
  href: string;
  iconName?: string;
  badge?: LocalizedText;
  children?: NavItem[];
}

export interface FooterNavGroup {
  id: string;
  title: LocalizedText;
  items: NavItem[];
}

export interface AnnouncementItem {
  id: string;
  text: LocalizedText;
  href?: string;
}

export interface FooterPlaceholderItem {
  id: string;
  label: LocalizedText;
  value: LocalizedText;
}

export interface SocialLinkPlaceholder {
  id: string;
  platform: LocalizedText;
  /** Left undefined until the client provides real profile URLs. */
  href?: string;
}

export interface StoreFooterConfig {
  brandIntro: LocalizedText;
  shippingSummary: {
    title: LocalizedText;
    description: LocalizedText;
  };
  contact: {
    title: LocalizedText;
    items: FooterPlaceholderItem[];
  };
  social: {
    title: LocalizedText;
    items: SocialLinkPlaceholder[];
  };
  copyrightNotice: LocalizedText;
}

/**
 * Temporary announcement messages displayed in the top bar.
 * Replace or pull from `store_settings` once backend integration is ready.
 */
export const storeAnnouncements: AnnouncementItem[] = [
  {
    id: "shipping-egypt",
    text: {
      ar: "شحن لجميع محافظات مصر",
      en: "Shipping across all governorates in Egypt",
    },
  },
  {
    id: "cod",
    text: {
      ar: "الدفع عند الاستلام",
      en: "Cash on Delivery available",
    },
  },
  {
    id: "new-collections",
    text: {
      ar: "اكتشف أحدث تشكيلات الشنط",
      en: "Discover the latest bag collections",
    },
    href: "/products",
  },
];

/**
 * Temporary main storefront navigation links.
 * Category links point to planned `/categories/[slug]` routes scaffolded in Phase 1.
 */
export const storeMainNavigation: NavItem[] = [
  { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
  { label: { ar: "جميع المنتجات", en: "All Products" }, href: "/products" },
  { label: { ar: "شنط اليد", en: "Handbags" }, href: "/categories/handbags" },
  { label: { ar: "شنط الكتف", en: "Shoulder Bags" }, href: "/categories/shoulder-bags" },
  { label: { ar: "شنط الظهر", en: "Backpacks" }, href: "/categories/backpacks" },
  { label: { ar: "العروض", en: "Offers" }, href: "/collections/offers" },
];

/**
 * Centralized footer navigation groups.
 * Do not add invented policy or external URLs before client approval.
 */
export const storeFooterNavigation: FooterNavGroup[] = [
  {
    id: "quick-links",
    title: { ar: "روابط سريعة", en: "Quick Links" },
    items: [
      { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
      { label: { ar: "جميع المنتجات", en: "All Products" }, href: "/products" },
      { label: { ar: "شنط اليد", en: "Handbags" }, href: "/categories/handbags" },
      { label: { ar: "شنط الكتف", en: "Shoulder Bags" }, href: "/categories/shoulder-bags" },
      { label: { ar: "شنط الظهر", en: "Backpacks" }, href: "/categories/backpacks" },
    ],
  },
  {
    id: "customer-service",
    title: { ar: "خدمة العملاء", en: "Customer Service" },
    items: [
      { label: { ar: "تواصل معنا", en: "Contact Us" }, href: "/contact" },
      { label: { ar: "من نحن", en: "About Us" }, href: "/about" },
      { label: { ar: "البحث", en: "Search" }, href: "/search" },
      { label: { ar: "سلة التسوق", en: "Cart" }, href: "/cart" },
    ],
  },
];

/**
 * Centralized temporary footer copy.
 * Explicitly contains NO invented phone numbers, emails, addresses, policies, or social URLs.
 */
export const storeFooterContent: StoreFooterConfig = {
  brandIntro: {
    ar: "وصف تعريفي مؤقت للعلامة التجارية. سيتم تحديث النبذة والهوية البصرية فور اعتمادها.",
    en: "Temporary brand introduction. Copy and identity will be updated upon client approval.",
  },
  shippingSummary: {
    title: { ar: "الشحن والاستبدال", en: "Shipping & Returns" },
    description: {
      ar: "سيتم إضافة تفاصيل سياسات الشحن والاستبدال المعتمدة هنا قبل الإطلاق الرسمي.",
      en: "Approved shipping and return policy details will be added here before launch.",
    },
  },
  contact: {
    title: { ar: "معلومات التواصل", en: "Contact Information" },
    items: [
      {
        id: "phone",
        label: { ar: "الهاتف", en: "Phone" },
        value: { ar: "سيتم إضافته لاحقًا", en: "To be added" },
      },
      {
        id: "email",
        label: { ar: "البريد الإلكتروني", en: "Email" },
        value: { ar: "سيتم إضافته لاحقًا", en: "To be added" },
      },
      {
        id: "location",
        label: { ar: "الموقع", en: "Location" },
        value: { ar: "مصر (سيتم تحديد العنوان لاحقًا)", en: "Egypt (address TBD)" },
      },
    ],
  },
  social: {
    title: { ar: "تابعنا", en: "Follow Us" },
    items: [
      { id: "instagram", platform: { ar: "إنستغرام", en: "Instagram" } },
      { id: "facebook", platform: { ar: "فيسبوك", en: "Facebook" } },
      { id: "tiktok", platform: { ar: "تيك توك", en: "TikTok" } },
      { id: "whatsapp", platform: { ar: "واتساب", en: "WhatsApp" } },
    ],
  },
  copyrightNotice: {
    ar: "جميع الحقوق محفوظة. محتوى مؤقت لحين اعتماد الهوية النهائية.",
    en: "All rights reserved. Temporary placeholder content.",
  },
};

export const adminNavigation: NavItem[] = [
  { label: { ar: "لوحة التحكم", en: "Dashboard" }, href: "/admin", iconName: "LayoutDashboard" },
  { label: { ar: "المنتجات", en: "Products" }, href: "/admin/products", iconName: "Package" },
  { label: { ar: "الأقسام", en: "Categories" }, href: "/admin/categories", iconName: "FolderTree" },
  { label: { ar: "الطلبات", en: "Orders" }, href: "/admin/orders", iconName: "ShoppingBag" },
  { label: { ar: "الإعدادات", en: "Settings" }, href: "/admin/settings", iconName: "Settings" },
];
