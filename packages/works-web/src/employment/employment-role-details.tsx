import {
  type IZComponentValueReadonly,
  ZCaption,
  ZHidden,
  ZParagraph,
  ZStack,
  ZSubtitle,
} from "@zthun/fashion-boutique";
import { ZSizeFixed } from "@zthun/fashion-tailor";
import { firstDefined, formatDateTime } from "@zthun/helpful-fn";
import { useMemo } from "react";

import { ZEmploymentSkills } from "./employment-skills.js";
import { type IZRole, ZRoleBuilder } from "./role.mjs";

export interface IZEmploymentRoleDetails extends IZComponentValueReadonly<IZRole> {}

export function ZEmploymentRoleDetails({ value }: IZEmploymentRoleDetails) {
  const _value = useMemo(
    () => firstDefined(new ZRoleBuilder().build(), value),
    [value],
  );

  const { title, start, end, responsibilities, achievements, skills } = _value;

  function renderDateRange() {
    const format = "MMMM yyyy";

    const fmtStart = formatDateTime(start, { format });
    const fmtEnd = end == null ? "Present" : formatDateTime(end, { format });

    return `${fmtStart} - ${fmtEnd}`;
  }

  function renderResponsibilities() {
    return (
      <div className="ZEmploymentRoleDetails-responsibilities">
        {responsibilities?.map((text) => (
          <ZParagraph
            className="ZEmploymentRoleDetails-responsibility"
            key={text}
            compact
          >
            {text}
          </ZParagraph>
        ))}
      </div>
    );
  }

  function renderAchievements() {
    return (
      <ZHidden on={!achievements?.length}>
        <ZStack gap={ZSizeFixed.Small}>
          <ZCaption compact>Achievements ({achievements?.length})</ZCaption>
          <ul style={{ margin: 0 }}>
            {achievements?.map((text) => (
              <ZCaption
                className="ZEmploymentRoleDetails-achievement"
                Element="li"
                compact
                key={text}
              >
                {text}
              </ZCaption>
            ))}
          </ul>
        </ZStack>
      </ZHidden>
    );
  }

  return (
    <ZStack className="ZEmploymentRoleDetails-root" gap={ZSizeFixed.Medium}>
      <ZStack gap={ZSizeFixed.ExtraSmall}>
        <ZSubtitle compact>{title}</ZSubtitle>
        <ZCaption compact>{renderDateRange()}</ZCaption>
      </ZStack>

      {renderResponsibilities()}
      {renderAchievements()}
      {!!skills?.length && <ZEmploymentSkills value={skills} />}
    </ZStack>
  );
}
