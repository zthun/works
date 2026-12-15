import { ZCaption, ZChip, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";
import { asStateData } from "@zthun/helpful-react";

import type { IZSkill } from "../skills/skill.mjs";
import { ZSkillFashions } from "../skills/skill-fashion.mjs";
import type { ZSkillId } from "../skills/skill-id.mjs";
import { useSkillsById } from "../skills/skills-service.mjs";

export interface IZEmploymentSkills {
  value: ZSkillId[];
}

export function ZEmploymentSkills({ value }: IZEmploymentSkills) {
  const [skills] = useSkillsById(value);
  const _skills = asStateData(skills, new Map<ZSkillId, IZSkill>());
  return (
    <ZStack
      className="ZEmploymentSkills-root"
      orientation={ZOrientation.Horizontal}
      gap={ZSizeFixed.ExtraSmall}
      wrap="wrap"
    >
      {Array.from(new Set(value), (id) => {
        const name = _skills.get(id)?.name;
        return name ? (
          <ZChip
            className="ZEmploymentSkills-skill"
            key={id}
            fashion={ZSkillFashions.get(id)}
          >
            <ZCaption Element="span" compact>
              {name}
            </ZCaption>
          </ZChip>
        ) : null;
      })}
    </ZStack>
  );
}
