/**
 * Product catalog service contract.
 *
 * TODO (Phase 6):
 * - Implement read queries against Supabase PostgreSQL (`products`, `product_variants`,
 *   `product_images`, `categories`).
 * - Add admin create/update/archive methods guarded by authenticated admin sessions.
 * - Tag cacheable reads using `CACHE_TAGS.products` and Next.js 16 `use cache`.
 *
 * Dependencies (future): @/lib/supabase/server, @/lib/constants, @/types
 * Runtime: Server-only data access layer.
 */

import type {
  PaginatedResult,
  Product,
  ProductFilterParams,
  ProductSummary,
} from "@/types";

export interface ProductsService {
  list(filters?: ProductFilterParams): Promise<PaginatedResult<ProductSummary>>;
  getBySlug(slug: string): Promise<Product | null>;
  getFeatured(limit?: number): Promise<ProductSummary[]>;
  getBestSellers(limit?: number): Promise<ProductSummary[]>;
  getNewArrivals(limit?: number): Promise<ProductSummary[]>;
  getRelated(productId: string, limit?: number): Promise<ProductSummary[]>;
}

/**
 * Placeholder implementation until Supabase is connected in Phase 6.
 * Intentionally throws instead of returning fake production data.
 */
export const productsService: ProductsService = {
  async list() {
    throw new Error("productsService.list is not implemented yet.");
  },
  async getBySlug() {
    throw new Error("productsService.getBySlug is not implemented yet.");
  },
  async getFeatured() {
    throw new Error("productsService.getFeatured is not implemented yet.");
  },
  async getBestSellers() {
    throw new Error("productsService.getBestSellers is not implemented yet.");
  },
  async getNewArrivals() {
    throw new Error("productsService.getNewArrivals is not implemented yet.");
  },
  async getRelated() {
    throw new Error("productsService.getRelated is not implemented yet.");
  },
};
