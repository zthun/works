import type { ZBranded, ZOptional } from "@zthun/helpful-fn";

/** A branded string identifying a skill. */
export type ZSkillId = ZBranded<string, "skill-id">;

/**
 * Treats a string as a skill ID without validating it.
 *
 * @param candidate -
 *        The catalog key to brand.
 *
 * @returns
 *        The original value with the ID type.
 */
export function castSkillId(candidate: string): ZSkillId;
/**
 * Brands a skill key without validating or converting it.
 *
 * @param candidate -
 *        The skill key, which may be null or undefined.
 *
 * @returns
 *        The branded skill ID, or the original null or undefined value.
 */
export function castSkillId(candidate: ZOptional<string>): ZOptional<ZSkillId>;
/**
 * Brands a skill key without validating or converting it.
 *
 * @param candidate -
 *        The skill key, which may be null or undefined.
 *
 * @returns
 *        The branded skill ID, or the original null or undefined value.
 */
export function castSkillId(candidate: ZOptional<string>): ZOptional<ZSkillId> {
  return candidate as ZOptional<ZSkillId>;
}
