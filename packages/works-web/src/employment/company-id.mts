import type { ZBranded, ZOptional } from "@zthun/helpful-fn";

/** A branded string identifying a company. */
export type ZCompanyId = ZBranded<string, "company-id">;

/**
 * Treats a string as a company ID without validating it.
 *
 * @param candidate -
 *        The catalog key to brand.
 *
 * @returns
 *        The original value with the ID type.
 */
export function castCompanyId(candidate: string): ZCompanyId;
/**
 * Brands a company key without validating or converting it.
 *
 * @param candidate -
 *        The company key, which may be null or undefined.
 *
 * @returns
 *        The branded company ID, or the original null or undefined value.
 */
export function castCompanyId(
  candidate: ZOptional<string>,
): ZOptional<ZCompanyId> {
  return candidate as ZOptional<ZCompanyId>;
}
