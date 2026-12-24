/**
 * Shared foundational TypeScript types used across storefront, admin, and services.
 *
 * Runtime: Type-only module (zero runtime overhead, safe for Server and Client Components).
 */

/** Canonical UUID identifier (matches planned PostgreSQL UUID primary keys). */
export type UUID = string;

/** ISO-8601 timestamp string (e.g. "2026-12-24T12:00:00.000Z"). */
export type ISODateString = string;

/** Supported ISO 4217 currency codes. Initial market is Egypt (EGP). */
export type CurrencyCode = "EGP";

/** Supported UI locales. Arabic is the default; English is planned for future expansion. */
export type Locale = "ar" | "en";

/** Document text direction corresponding to the active locale. */
export type TextDirection = "rtl" | "ltr";

/**
 * Bilingual text container ready for Arabic-first content with future English support.
 * English is optional until full multi-language content management is introduced.
 */
export interface LocalizedText {
  ar: string;
  en?: string;
}

/** Sort order direction for queries and tables. */
export type SortDirection = "asc" | "desc";

/** Standard pagination metadata for list responses. */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  totalItems: number;
  totalPages: number;
}

/** Standard paginated result wrapper returned by service layer list methods. */
export interface PaginatedResult<T> {
  items: T[];
  pagination: PaginationMeta;
}

/** Discriminated union representing a typed API or Server Action result. */
export type ApiResponse<T> =
  | {
      success: true;
      data: T;
      message?: string;
    }
  | {
      success: false;
      error: {
        code: string;
        message: string;
        fieldErrors?: Record<string, string[]>;
      };
    };
