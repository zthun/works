import type { ZBranded, ZOptional } from "@zthun/helpful-fn";

export type ZSkillId = ZBranded<string, "skill-id">;

export function castSkillId(candidate: string): ZSkillId;
export function castSkillId(candidate: ZOptional<string>): ZOptional<ZSkillId>;
export function castSkillId(candidate: ZOptional<string>): ZOptional<ZSkillId> {
  return candidate as ZOptional<ZSkillId>;
}
