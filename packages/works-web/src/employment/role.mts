import type { ZDateTime } from "@zthun/helpful-fn";
import { firstDefined } from "@zthun/helpful-fn";
import { castArray, isUndefined, omitBy } from "lodash-es";

import type { ZSkillId } from "../skills/skill-id.mjs";

export interface IZRole {
  _id?: string;
  title?: string;
  start?: ZDateTime;
  end?: ZDateTime;
  responsibilities?: string[];
  achievements?: string[];
  skills?: ZSkillId[];
}

export class ZRoleBuilder {
  private readonly _role: IZRole = {};

  public id(id?: string): this {
    this._role._id = id;
    return this;
  }

  public title(title?: string): this {
    this._role.title = title;
    return this;
  }

  public start(start?: ZDateTime): this {
    this._role.start = start;
    return this;
  }

  public end(end?: ZDateTime): this {
    this._role.end = end;
    return this;
  }

  public current = this.end.bind(this, null);

  public responsibilities(responsibilities?: readonly string[]): this {
    this._role.responsibilities = responsibilities?.slice();
    return this;
  }

  public responsibility(responsibility: string | string[]): this {
    const responsibilities = firstDefined([], this._role.responsibilities);
    return this.responsibilities(responsibilities.concat(responsibility));
  }

  public achievements(achievements?: readonly string[]): this {
    this._role.achievements = achievements?.slice();
    return this;
  }

  public achievement(achievement: string | string[]): this {
    const achievements = firstDefined([], this._role.achievements);
    return this.achievements(achievements.concat(achievement));
  }

  public skills(skills?: readonly ZSkillId[]): this {
    this._role.skills = skills?.slice();
    return this;
  }

  public skill(skill?: ZSkillId | readonly ZSkillId[]): this {
    const newSkills = castArray(skill).filter(Boolean);
    const skills = firstDefined([], this._role.skills);
    return this.skills(skills.concat(newSkills));
  }

  public build(): IZRole {
    const clone = structuredClone(this._role);
    return omitBy(clone, isUndefined) as IZRole;
  }
}
