import type { ZDateTime } from "@zthun/helpful-fn";
import { firstDefined } from "@zthun/helpful-fn";
import { castArray, isUndefined, omitBy } from "lodash-es";

import type { ZSkillId } from "../skills/skill-id.mjs";

/** A position held during a period of employment. */
export interface IZRole {
  /** Unique key for this position within the company. */
  _id?: string;
  /** Job title displayed above the date range. */
  title?: string;
  /** First month in the role, recorded as the first day of the month. */
  start?: ZDateTime;
  /** Last month in the role. A missing or null date displays as “Present”. */
  end?: ZDateTime;
  /** Paragraphs describing the work in display order. */
  responsibilities?: string[];
  /** Accomplishments listed below the responsibilities. */
  achievements?: string[];
  /** Skill identifiers in the order the chips should appear. */
  skills?: ZSkillId[];
}

/** Builds roles with chainable setters. Undefined fields are omitted. */
export class ZRoleBuilder {
  private readonly _role: IZRole = {};

  /**
   * Sets the identifier.
   *
   * @param id -
   *        Unique key for this position within the company.
   *
   * @returns
   *        This builder.
   */
  public id(id?: string): this {
    this._role._id = id;
    return this;
  }

  /**
   * Sets the title.
   *
   * @param title -
   *        Job title displayed above the date range.
   *
   * @returns
   *        This builder.
   */
  public title(title?: string): this {
    this._role.title = title;
    return this;
  }

  /**
   * Sets the start.
   *
   * @param start -
   *        First month in the role, recorded as the first day of the month.
   *
   * @returns
   *        This builder.
   */
  public start(start?: ZDateTime): this {
    this._role.start = start;
    return this;
  }

  /**
   * Sets the end.
   *
   * @param end -
   *        Last month in the role. A missing or null date displays as “Present”.
   *
   * @returns
   *        This builder.
   */
  public end(end?: ZDateTime): this {
    this._role.end = end;
    return this;
  }

  /**
   * Sets the end date to `null` for an ongoing role.
   *
   * @returns
   *        This builder.
   */
  public current = this.end.bind(this, null);

  /**
   * Replaces the responsibilities.
   *
   * @param responsibilities -
   *        Paragraphs describing the work in display order.
   *
   * @returns
   *        This builder.
   */
  public responsibilities(responsibilities?: readonly string[]): this {
    this._role.responsibilities = responsibilities?.slice();
    return this;
  }

  /**
   * Appends to the responsibilities.
   *
   * @param responsibility -
   *        One or more paragraphs describing the work.
   *
   * @returns
   *        This builder.
   */
  public responsibility(responsibility: string | string[]): this {
    const responsibilities = firstDefined([], this._role.responsibilities);
    return this.responsibilities(responsibilities.concat(responsibility));
  }

  /**
   * Replaces the achievements.
   *
   * @param achievements -
   *        Accomplishments listed below the responsibilities.
   *
   * @returns
   *        This builder.
   */
  public achievements(achievements?: readonly string[]): this {
    this._role.achievements = achievements?.slice();
    return this;
  }

  /**
   * Appends to the achievement list.
   *
   * @param achievement -
   *        One or more accomplishments to list.
   *
   * @returns
   *        This builder.
   */
  public achievement(achievement: string | string[]): this {
    const achievements = firstDefined([], this._role.achievements);
    return this.achievements(achievements.concat(achievement));
  }

  /**
   * Replaces the skills.
   *
   * @param skills -
   *        Skill identifiers in the order the chips should appear.
   *
   * @returns
   *        This builder.
   */
  public skills(skills?: readonly ZSkillId[]): this {
    this._role.skills = skills?.slice();
    return this;
  }

  /**
   * Appends to the skill list.
   *
   * @param skill -
   *        Skill IDs to add. Empty or missing IDs are ignored.
   *
   * @returns
   *        This builder.
   */
  public skill(skill?: ZSkillId | readonly ZSkillId[]): this {
    const newSkills = castArray(skill).filter(Boolean);
    const skills = firstDefined([], this._role.skills);
    return this.skills(skills.concat(newSkills));
  }

  /**
   * Builds the role record from the current settings.
   *
   * @returns
   *        An independent copy with undefined fields omitted.
   */
  public build(): IZRole {
    const clone = structuredClone(this._role);
    return omitBy(clone, isUndefined) as IZRole;
  }
}
