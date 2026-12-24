/**
 * Category and collection domain models.
 *
 * Runtime: Type-only module.
 */

import type { ISODateString, LocalizedText, UUID } from "./common";

/** Product taxonomy category (supports optional single-level or nested hierarchy). */
export interface Category {
  id: UUID;
  slug: string;
  name: LocalizedText;
  description?: LocalizedText;
  imageUrl?: string;
  imageAlt?: LocalizedText;
  parentId?: UUID | null;
  sortOrder: number;
  isActive: boolean;
  isFeatured: boolean;
  seoTitle?: LocalizedText;
  seoDescription?: LocalizedText;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}

/**
 * Merchandising collection (e.g. seasonal drops, curated edits, best-seller groups).
 * Distinct from hierarchical categories so products can belong to multiple collections.
 */
export interface Collection {
  id: UUID;
  slug: string;
  name: LocalizedText;
  description?: LocalizedText;
  bannerImageUrl?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: ISODateString;
  updatedAt: ISODateString;
}
