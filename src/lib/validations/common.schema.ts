/**
 * Reusable primitive Zod validation schemas shared across forms and API routes.
 *
 * TODO: Add feature-specific schemas (product, category, checkout, order, settings)
 * as each phase is implemented.
 *
 * Runtime: Safe for both Server and Client Components.
 */

import { z } from "zod";

/** Non-empty trimmed string validator. */
export const nonEmptyStringSchema = z.string().trim().min(1);

/**
 * Egyptian mobile phone validator accepting local (`01XXXXXXXXX`) and
 * international (`+201XXXXXXXXX` / `201XXXXXXXXX`) formats.
 */
export const egyptianPhoneSchema = z
  .string()
  .trim()
  .regex(/^(?:\+?20)?0?1[0125][0-9]{8}$/, "Invalid Egyptian mobile phone number");

/** Positive integer quantity validator (used by cart and order items). */
export const positiveQuantitySchema = z.number().int().positive();

/** Non-negative monetary amount validator. */
export const moneyAmountSchema = z.number().finite().min(0);

/** Bilingual localized text object matching `LocalizedText`. */
export const localizedTextSchema = z.object({
  ar: nonEmptyStringSchema,
  en: z.string().trim().min(1).optional(),
});
