import type { ZBranded, ZOptional } from "@zthun/helpful-fn";

export type ZCompanyId = ZBranded<string, "company-id">;

export function castCompanyId(candidate: string): ZCompanyId;
export function castCompanyId(
  candidate: ZOptional<string>,
): ZOptional<ZCompanyId> {
  return candidate as ZOptional<ZCompanyId>;
}
