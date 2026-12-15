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

/** Props for a position and its date range, duties and achievements. */
export interface IZEmploymentRoleDetails extends IZComponentValueReadonly<IZRole> {}

/**
 * Renders a position and its date range, duties and achievements.
 *
 * @param props -
 *        The position to display, supplied as `value`.
 *
 * @returns
 *        The position, date range, duties, achievements and skill chips.
 */
export function ZEmploymentRoleDetails({ value }: IZEmploymentRoleDetails) {
  const _value = useMemo(
    () => firstDefined(new ZRoleBuilder().build(), value),
    [value],
  );

  const { title, start, end, responsibilities, achievements, skills } = _value;

  /**
   * Formats the dates for this position.
   *
   * @returns
   *        The month and year range, ending in “Present” for an ongoing role.
   */
  function renderDateRange() {
    const format = "MMMM yyyy";

    const fmtStart = formatDateTime(start, { format });
    const fmtEnd = end == null ? "Present" : formatDateTime(end, { format });

    return `${fmtStart} - ${fmtEnd}`;
  }

  /**
   * Renders the duties for this position.
   *
   * @returns
   *        One paragraph for each responsibility in the role.
   */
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

  /**
   * Renders the accomplishments for this position.
   *
   * @returns
   *        A counted list that stays hidden when there are no achievements.
   */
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
