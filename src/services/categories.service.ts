/**
 * Category and collection service contract.
 *
 * TODO (Phase 6):
 * - Implement read queries against Supabase PostgreSQL (`categories`, `collections`).
 * - Add admin CRUD methods with cache tag invalidation (`CACHE_TAGS.categories`).
 *
 * Dependencies (future): @/lib/supabase/server, @/lib/constants, @/types
 * Runtime: Server-only data access layer.
 */

import type { Category, Collection } from "@/types";

export interface CategoriesService {
  listActive(): Promise<Category[]>;
  listFeatured(): Promise<Category[]>;
  getBySlug(slug: string): Promise<Category | null>;
  listCollections(): Promise<Collection[]>;
  getCollectionBySlug(slug: string): Promise<Collection | null>;
}

export const categoriesService: CategoriesService = {
  async listActive() {
    throw new Error("categoriesService.listActive is not implemented yet.");
  },
  async listFeatured() {
    throw new Error("categoriesService.listFeatured is not implemented yet.");
  },
  async getBySlug() {
    throw new Error("categoriesService.getBySlug is not implemented yet.");
  },
  async listCollections() {
    throw new Error("categoriesService.listCollections is not implemented yet.");
  },
  async getCollectionBySlug() {
    throw new Error("categoriesService.getCollectionBySlug is not implemented yet.");
  },
};
