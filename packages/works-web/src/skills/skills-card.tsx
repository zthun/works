import {
  useFashionTheme,
  ZCaption,
  ZCard,
  ZChip,
  ZIconFontAwesome,
  ZImage,
  ZList,
  ZListItem,
  ZStack,
  ZSubtitle,
  ZSuspenseProgress,
  ZVisible,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { ZOrientation } from "@zthun/helpful-fn";
import { isStateErrored, isStateLoading } from "@zthun/helpful-react";

import type { IZSkill } from "./skill.mjs";
import { ZSkillRanking, ZSkillType } from "./skill.mjs";
import { useSkillsOfType } from "./skills-service.mjs";

const TypeLabels: Record<ZSkillType, string> = {
  [ZSkillType.Language]: "Languages",
  [ZSkillType.Framework]: "Frameworks",
  [ZSkillType.Tool]: "Tools",
  [ZSkillType.Cloud]: "Cloud",
  [ZSkillType.Engineering]: "Engineering",
};

const TypeAvatarUrls: Record<ZSkillType, string> = {
  [ZSkillType.Language]: "/images/skills/languages.png",
  [ZSkillType.Framework]: "/images/skills/frameworks.png",
  [ZSkillType.Tool]: "/images/skills/tools.png",
  [ZSkillType.Cloud]: "/images/skills/cloud.png",
  [ZSkillType.Engineering]: "/images/site-map/skills.png",
};

const RankingLabels: Record<ZSkillRanking, string> = {
  [ZSkillRanking.HeardAboutIt]: "Heard about it",
  [ZSkillRanking.LookedAtIt]: "Looked at it",
  [ZSkillRanking.TriedItOut]: "Tried it out",
  [ZSkillRanking.Hobby]: "Hobby",
  [ZSkillRanking.UsedAtWorkSome]: "Used at work occasionally",
  [ZSkillRanking.UsedAtWorkALot]: "Used at work often",
  [ZSkillRanking.Expert]: "Expert",
  [ZSkillRanking.CanTrainOthers]: "Can train others",
  [ZSkillRanking.Master]: "Master",
  [ZSkillRanking.Contributor]: "Contributor",
};

export interface IZSkillsCard {
  type: ZSkillType;
}

export function ZSkillsCard({ type }: IZSkillsCard) {
  const { error, info } = useFashionTheme();
  const [skills] = useSkillsOfType(type);
  const heading = TypeLabels[type];
  const srcUrl = TypeAvatarUrls[type];

  const renderSkill = ({ _id, name = "?", ranking }: IZSkill) => {
    return (
      <ZListItem
        className="ZSkillsCard-skill"
        key={_id}
        data-skill={_id}
        data-ranking={ranking}
        compact
      >
        <ZStack
          orientation={ZOrientation.Horizontal}
          align={{ items: "center" }}
          justify={{ content: "space-between" }}
          wrap="wrap"
          gap={ZSizeFixed.Small}
        >
          <ZSubtitle
            className="ZSkillsCard-skill-name"
            Element="strong"
            compact
          >
            {name}
          </ZSubtitle>
          <ZVisible on={!!ranking}>
            <ZChip>
              <ZCaption Element="span" compact>
                {RankingLabels[ranking!]}
              </ZCaption>
            </ZChip>
          </ZVisible>
        </ZStack>
      </ZListItem>
    );
  };

  const renderSkills = () => {
    if (isStateLoading(skills)) {
      return <ZSuspenseProgress height={ZSizeFixed.Small} />;
    }

    if (isStateErrored(skills)) {
      return (
        <ZStack
          orientation={ZOrientation.Horizontal}
          gap={ZSizeFixed.ExtraSmall}
          align={{ items: "center" }}
        >
          <ZIconFontAwesome
            fashion={error}
            name="circle-exclamation"
            width={ZSizeFixed.ExtraSmall}
          />
          <ZCaption compact>{skills.message}</ZCaption>
        </ZStack>
      );
    }

    if (!skills.length) {
      return (
        <ZStack
          orientation={ZOrientation.Horizontal}
          gap={ZSizeFixed.ExtraSmall}
          align={{ items: "center" }}
        >
          <ZIconFontAwesome
            fashion={info}
            name="circle-info"
            width={ZSizeFixed.ExtraSmall}
          />
          <ZCaption compact>No skills listed yet.</ZCaption>
        </ZStack>
      );
    }

    return <ZList compact>{skills.map(renderSkill)}</ZList>;
  };

  return (
    <ZCard
      className="ZSkillsCard-root"
      name={type}
      TitleProps={{
        avatar: (
          <ZImage
            src={srcUrl}
            width={ZSizeFixed.Medium}
            height={ZSizeFixed.Medium}
          />
        ),
        heading,
      }}
    >
      {renderSkills()}
    </ZCard>
  );
}
