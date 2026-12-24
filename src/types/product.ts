/**
 * Product catalog domain models.
 *
 * Runtime: Type-only module.
 *
 * Notes:
 * - Prices are stored in minor-free numeric EGP units (or integer piasters if migrated
 *   later; confirm storage unit before creating PostgreSQL tables in Phase 6).
 * - Stock quantity is tracked per variant so color/size combinations stay accurate.
 */

import type { CurrencyCode, ISODateString, LocalizedText, UUID } from "./common";
import type { Category } from "./category";

/** Publication lifecycle status of a product in the catalog. */
export type ProductStatus = "draft" | "active" | "archived";

/** Color metadata for swatches and filtering. */
export interface ProductColorOption {
  /** Stable slug/key used in query params and filters (e.g. "black", "burgundy"). */
  key: string;
  name: LocalizedText;
  /** CSS hex value used solely for swatch rendering (e.g. "#1f1f1f"). */
  hex: string;
}

/** Product media asset stored in Supabase Storage (future). */
export interface ProductImage {
  id: UUID;
  productId: UUID;
  /** Optional link to a specific variant color so galleries can highlight it. */
  variantId?: UUID | null;
  url: string;
  alt: LocalizedText;
  sortOrder: number;
  isPrimary: boolean;
}

/**
 * Sellable SKU variant representing a color and optional size combination.
 * Products without visible variants should still have one default variant.
 */
export interface ProductVariant {
  id: UUID;
  productId: UUID;
  sku: string;
  color: ProductColorOption;
  /** Optional size label (e.g. "Small", "Medium", "Large", "One Size"). */
  size?: string | null;
  /** Optional variant-level price override; falls back to product price when omitted. */
  priceOverride?: number | null;
  /** Optional variant-level compare-at price override. */
  compareAtPriceOverride?: number | null;
  stockQuantity: number;
  lowStockThreshold: number;
  isAvailable: boolean;
  isDefault: boolean;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/** Physical attributes relevant to bags and fashion accessories. */
export interface ProductSpecifications {
  material?: LocalizedText;
  lining?: LocalizedText;
  closureType?: LocalizedText;
  strapType?: LocalizedText;
  /** Dimensions expressed in centimeters. */
  dimensionsCm?: {
    width?: number;
    height?: number;
    depth?: number;
    strapDrop?: number;
  };
  weightGrams?: number;
  careInstructions?: LocalizedText;
  origin?: LocalizedText;
}

/** Full product entity used on product detail pages and admin product management. */
export interface Product {
  id: UUID;
  slug: string;
  name: LocalizedText;
  shortDescription?: LocalizedText;
  description: LocalizedText;
  categoryId: UUID;
  category?: Pick<Category, "id" | "slug" | "name">;
  collectionIds?: UUID[];
  status: ProductStatus;
  currency: CurrencyCode;
  /** Original (base) selling price before discount. */
  originalPrice: number;
  /** Active discounted price when on sale; null/undefined when not discounted. */
  discountedPrice?: number | null;
  images: ProductImage[];
  variants: ProductVariant[];
  specifications: ProductSpecifications;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/** Lightweight product representation for cards, grids, and search results. */
export interface ProductSummary {
  id: UUID;
  slug: string;
  name: LocalizedText;
  categoryId: UUID;
  categorySlug?: string;
  currency: CurrencyCode;
  originalPrice: number;
  discountedPrice?: number | null;
  primaryImage?: Pick<ProductImage, "url" | "alt">;
  availableColors: ProductColorOption[];
  inStock: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

/** Supported catalog sorting options. */
export type ProductSortOption =
  | "featured"
  | "newest"
  | "best_selling"
  | "price_asc"
  | "price_desc";

/** Query filter contract shared between URL search params, UI filters, and services. */
export interface ProductFilterParams {
  query?: string;
  categorySlug?: string;
  collectionSlug?: string;
  minPrice?: number;
  maxPrice?: number;
  colorKeys?: string[];
  inStockOnly?: boolean;
  isFeatured?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  sort?: ProductSortOption;
  page?: number;
  pageSize?: number;
}
