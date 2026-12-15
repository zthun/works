import { isUndefined, omitBy } from "lodash-es";

import { type ZSkillId } from "./skill-id.mjs";

/** Categories for grouping and searching skills. */
export enum ZSkillType {
  Language = "language",
  Framework = "framework",
  Tool = "tool",
  Cloud = "cloud",
  Engineering = "engineering",
}

/** Experience levels from awareness (1) to active contribution (10). */
export enum ZSkillRanking {
  HeardAboutIt = 1,
  LookedAtIt = 2,
  TriedItOut = 3,
  Hobby = 4,
  UsedAtWorkSome = 5,
  UsedAtWorkALot = 6,
  Expert = 7,
  CanTrainOthers = 8,
  Master = 9,
  Contributor = 10,
}

/** A technology or practice referenced by employment roles. */
export interface IZSkill {
  /** Catalog key used by roles and chip colors. */
  _id?: ZSkillId;
  /** Label shown on the skill chip. */
  name?: string;
  /** Category used when searching the skill catalog. */
  type?: ZSkillType;
  /** Experience level on the scale from 1 to 10. */
  ranking?: ZSkillRanking;
}

/** Builds skills with chainable setters. Undefined fields are omitted. */
export class ZSkillBuilder {
  private readonly _skill: IZSkill = {};

  /**
   * Sets the identifier.
   *
   * @param id -
   *        Catalog key used by roles and chip colors.
   *
   * @returns
   *        This builder.
   */
  public id(id?: ZSkillId): this {
    this._skill._id = id;
    return this;
  }

  /**
   * Sets the name.
   *
   * @param name -
   *        Label shown on the skill chip.
   *
   * @returns
   *        This builder.
   */
  public name(name: string | undefined): this {
    this._skill.name = name;
    return this;
  }

  /**
   * Sets the type.
   *
   * @param type -
   *        Category used when searching the skill catalog.
   *
   * @returns
   *        This builder.
   */
  public type(type: ZSkillType | undefined): this {
    this._skill.type = type;
    return this;
  }

  /**
   * Sets the category to language.
   *
   * @returns
   *        This builder.
   */
  public language = this.type.bind(this, ZSkillType.Language);
  /**
   * Sets the category to framework.
   *
   * @returns
   *        This builder.
   */
  public framework = this.type.bind(this, ZSkillType.Framework);
  /**
   * Sets the category to tool.
   *
   * @returns
   *        This builder.
   */
  public tool = this.type.bind(this, ZSkillType.Tool);
  /**
   * Sets the category to cloud.
   *
   * @returns
   *        This builder.
   */
  public cloud = this.type.bind(this, ZSkillType.Cloud);
  /**
   * Sets the category to engineering.
   *
   * @returns
   *        This builder.
   */
  public engineering = this.type.bind(this, ZSkillType.Engineering);

  /**
   * Sets the ranking.
   *
   * @param ranking -
   *        Experience level on the scale from 1 to 10.
   *
   * @returns
   *        This builder.
   */
  public ranking(ranking: ZSkillRanking | undefined): this {
    this._skill.ranking = ranking;
    return this;
  }

  /**
   * Sets the experience level to 1 (heard about it).
   *
   * @returns
   *        This builder.
   */
  public heardAboutIt = this.ranking.bind(this, ZSkillRanking.HeardAboutIt);
  /**
   * Sets the experience level to 2 (looked at it).
   *
   * @returns
   *        This builder.
   */
  public lookedAtIt = this.ranking.bind(this, ZSkillRanking.LookedAtIt);
  /**
   * Sets the experience level to 3 (tried it out).
   *
   * @returns
   *        This builder.
   */
  public triedItOut = this.ranking.bind(this, ZSkillRanking.TriedItOut);
  /**
   * Sets the experience level to 4 (hobby).
   *
   * @returns
   *        This builder.
   */
  public hobby = this.ranking.bind(this, ZSkillRanking.Hobby);
  /**
   * Sets the experience level to 5 (occasional professional use).
   *
   * @returns
   *        This builder.
   */
  public usedAtWorkSome = this.ranking.bind(this, ZSkillRanking.UsedAtWorkSome);
  /**
   * Sets the experience level to 6 (frequent professional use).
   *
   * @returns
   *        This builder.
   */
  public usedAtWorkALot = this.ranking.bind(this, ZSkillRanking.UsedAtWorkALot);
  /**
   * Sets the experience level to 7 (expert).
   *
   * @returns
   *        This builder.
   */
  public expert = this.ranking.bind(this, ZSkillRanking.Expert);
  /**
   * Sets the experience level to 8 (can train others).
   *
   * @returns
   *        This builder.
   */
  public canTrainOthers = this.ranking.bind(this, ZSkillRanking.CanTrainOthers);
  /**
   * Sets the experience level to 9 (master).
   *
   * @returns
   *        This builder.
   */
  public master = this.ranking.bind(this, ZSkillRanking.Master);
  /**
   * Sets the experience level to 10 (contributor).
   *
   * @returns
   *        This builder.
   */
  public contributor = this.ranking.bind(this, ZSkillRanking.Contributor);

  /**
   * Builds the skill record from the current settings.
   *
   * @returns
   *        An independent copy with undefined fields omitted.
   */
  public build(): IZSkill {
    const clone = structuredClone(this._skill);

    return omitBy(clone, isUndefined) as IZSkill;
  }
}
