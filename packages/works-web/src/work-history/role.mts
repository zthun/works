import type { ZNullable } from "@zthun/helpful-fn";
import { isUndefined, omitBy } from "lodash-es";

import type { ZSkillId } from "../skills/skill-id.mjs";

export interface IZRole {
  _id?: string;
  title?: string;
  start?: EpochTimeStamp;
  end?: ZNullable<EpochTimeStamp>;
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

  public start(start?: EpochTimeStamp): this {
    this._role.start = start;
    return this;
  }

  public end(end?: ZNullable<EpochTimeStamp>): this {
    this._role.end = end;
    return this;
  }

  public responsibilities(responsibilities?: readonly string[]): this {
    this._role.responsibilities = responsibilities?.slice();
    return this;
  }

  public achievements(achievements?: readonly string[]): this {
    this._role.achievements = achievements?.slice();
    return this;
  }

  public skills(skills?: readonly ZSkillId[]): this {
    this._role.skills = skills?.slice();
    return this;
  }

  public build(): IZRole {
    const clone = structuredClone(this._role);
    return omitBy(clone, isUndefined) as IZRole;
  }
}
