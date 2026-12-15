import { ZGrid, ZStack } from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";

import { ZSkillType } from "./skill.mjs";
import { ZSkillsCard } from "./skills-card.js";

export function ZSkillsPage() {
  return (
    <ZGrid
      className="ZSkillsPage-root"
      columns={{ xl: "1fr 1fr", md: "1fr" }}
      gap={ZSizeFixed.Large}
    >
      <ZSkillsCard type={ZSkillType.Language} />
      <ZSkillsCard type={ZSkillType.Framework} />
      <ZSkillsCard type={ZSkillType.Tool} />

      <ZStack gap={ZSizeFixed.Large}>
        <ZSkillsCard type={ZSkillType.Engineering} />
        <ZSkillsCard type={ZSkillType.Cloud} />
      </ZStack>
    </ZGrid>
  );
}
