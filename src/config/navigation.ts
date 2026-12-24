/**
 * Navigation item contracts and placeholder route maps for storefront and admin.
 *
 * TODO: Replace static placeholder arrays with dynamic category/collection links
 * once the Supabase backend is integrated in Phase 6.
 *
 * Runtime: Safe for both Server and Client Components.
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
  title: LocalizedText;
  items: NavItem[];
}

export const storeMainNavigation: NavItem[] = [
  { label: { ar: "الرئيسية", en: "Home" }, href: "/" },
  { label: { ar: "المنتجات", en: "Products" }, href: "/products" },
  { label: { ar: "من نحن", en: "About" }, href: "/about" },
  { label: { ar: "تواصل معنا", en: "Contact" }, href: "/contact" },
];

export const storeFooterNavigation: FooterNavGroup[] = [
  {
    title: { ar: "المتجر", en: "Shop" },
    items: [
      { label: { ar: "جميع المنتجات", en: "All Products" }, href: "/products" },
      { label: { ar: "البحث", en: "Search" }, href: "/search" },
    ],
  },
  {
    title: { ar: "المعلومات", en: "Information" },
    items: [
      { label: { ar: "من نحن", en: "About Us" }, href: "/about" },
      { label: { ar: "تواصل معنا", en: "Contact Us" }, href: "/contact" },
    ],
  },
];

export const adminNavigation: NavItem[] = [
  { label: { ar: "لوحة التحكم", en: "Dashboard" }, href: "/admin", iconName: "LayoutDashboard" },
  { label: { ar: "المنتجات", en: "Products" }, href: "/admin/products", iconName: "Package" },
  { label: { ar: "الأقسام", en: "Categories" }, href: "/admin/categories", iconName: "FolderTree" },
  { label: { ar: "الطلبات", en: "Orders" }, href: "/admin/orders", iconName: "ShoppingBag" },
  { label: { ar: "الإعدادات", en: "Settings" }, href: "/admin/settings", iconName: "Settings" },
];
