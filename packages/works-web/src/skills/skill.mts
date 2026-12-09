import { isTagged, ZTag } from "@zthun/helpful-reflection";
import { isUndefined, omitBy } from "lodash-es";

export enum ZSkillType {
  Language = "language",
  Framework = "framework",
  Tool = "tool",
  Cloud = "cloud",
}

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

export interface IZSkill {
  _id?: string;
  name?: string;
  type?: ZSkillType;
  ranking?: ZSkillRanking;
}

export class ZSkillBuilder {
  private readonly _skill: IZSkill = {};

  public id(id: string | undefined): this {
    this._skill._id = id;
    return this;
  }

  public name(name: string | undefined): this {
    this._skill.name = name;
    return this;
  }

  public type(type: ZSkillType | undefined): this {
    this._skill.type = type;
    return this;
  }

  public language = this.type.bind(this, ZSkillType.Language);
  public framework = this.type.bind(this, ZSkillType.Framework);
  public tool = this.type.bind(this, ZSkillType.Tool);
  public cloud = this.type.bind(this, ZSkillType.Cloud);

  public ranking(ranking: ZSkillRanking | undefined): this {
    this._skill.ranking = ranking;
    return this;
  }

  public heardAboutIt = this.ranking.bind(this, ZSkillRanking.HeardAboutIt);
  public lookedAtIt = this.ranking.bind(this, ZSkillRanking.LookedAtIt);
  public triedItOut = this.ranking.bind(this, ZSkillRanking.TriedItOut);
  public hobby = this.ranking.bind(this, ZSkillRanking.Hobby);
  public usedAtWorkSome = this.ranking.bind(this, ZSkillRanking.UsedAtWorkSome);
  public usedAtWorkALot = this.ranking.bind(this, ZSkillRanking.UsedAtWorkALot);
  public expert = this.ranking.bind(this, ZSkillRanking.Expert);
  public canTrainOthers = this.ranking.bind(this, ZSkillRanking.CanTrainOthers);
  public master = this.ranking.bind(this, ZSkillRanking.Master);
  public contributor = this.ranking.bind(this, ZSkillRanking.Contributor);

  public build(): IZSkill {
    const clone = structuredClone(this._skill);

    return omitBy(clone, isUndefined) as IZSkill;
  }
}

const KnownSkill = "known-skill";

export class ZKnownSkills {
  public static all(): IZSkill[] {
    return Object.getOwnPropertyNames(ZKnownSkills)
      .filter((name) => isTagged(KnownSkill, ZKnownSkills, name))
      .map((name) => ZKnownSkills[name] as () => IZSkill)
      .map((createSkill) => createSkill.call(ZKnownSkills));
  }

  @ZTag(KnownSkill)
  public static typescript(): IZSkill {
    return new ZSkillBuilder()
      .id("typescript")
      .name("TypeScript")
      .language()
      .canTrainOthers()
      .build();
  }
}
