import { isTagged, ZTag } from "@zthun/helpful-reflection";
import { isUndefined, omitBy } from "lodash-es";

export enum ZSkillType {
  Language = "language",
  Framework = "framework",
  Tool = "tool",
  Cloud = "cloud",
  Engineering = "engineering",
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
  public engineering = this.type.bind(this, ZSkillType.Engineering);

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

  @ZTag(KnownSkill)
  public static javaScript(): IZSkill {
    return new ZSkillBuilder()
      .id("javascript")
      .name("JavaScript")
      .language()
      .canTrainOthers()
      .build();
  }

  @ZTag(KnownSkill)
  public static cSharp(): IZSkill {
    return new ZSkillBuilder()
      .id("c-sharp")
      .name("C#")
      .language()
      .canTrainOthers()
      .build();
  }

  @ZTag(KnownSkill)
  public static java(): IZSkill {
    return new ZSkillBuilder()
      .id("java")
      .name("Java")
      .language()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static sql(): IZSkill {
    return new ZSkillBuilder()
      .id("sql")
      .name("SQL")
      .language()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static html(): IZSkill {
    return new ZSkillBuilder()
      .id("html")
      .name("HTML (including HTML5)")
      .language()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static css(): IZSkill {
    return new ZSkillBuilder()
      .id("css")
      .name("CSS")
      .language()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static xml(): IZSkill {
    return new ZSkillBuilder()
      .id("xml")
      .name("XML")
      .language()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static sass(): IZSkill {
    return new ZSkillBuilder()
      .id("sass")
      .name("Sass")
      .language()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static python(): IZSkill {
    return new ZSkillBuilder()
      .id("python")
      .name("Python")
      .language()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static json(): IZSkill {
    return new ZSkillBuilder()
      .id("json")
      .name("JSON")
      .language()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static react(): IZSkill {
    return new ZSkillBuilder()
      .id("react")
      .name("React.js")
      .framework()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static dotNet(): IZSkill {
    return new ZSkillBuilder()
      .id("dotnet")
      .name(".NET")
      .framework()
      .canTrainOthers()
      .build();
  }

  @ZTag(KnownSkill)
  public static angular(): IZSkill {
    return new ZSkillBuilder()
      .id("angular")
      .name("Angular")
      .framework()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static nestJs(): IZSkill {
    return new ZSkillBuilder()
      .id("nestjs")
      .name("NestJS")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static spring(): IZSkill {
    return new ZSkillBuilder()
      .id("spring")
      .name("Spring Framework")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static wpf(): IZSkill {
    return new ZSkillBuilder()
      .id("wpf")
      .name("WPF")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static bootstrap(): IZSkill {
    return new ZSkillBuilder()
      .id("bootstrap")
      .name("Bootstrap")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static vitest(): IZSkill {
    return new ZSkillBuilder()
      .id("vitest")
      .name("Vitest")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static jest(): IZSkill {
    return new ZSkillBuilder()
      .id("jest")
      .name("Jest")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static junit(): IZSkill {
    return new ZSkillBuilder()
      .id("junit")
      .name("JUnit")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static mockito(): IZSkill {
    return new ZSkillBuilder()
      .id("mockito")
      .name("Mockito")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static nunit(): IZSkill {
    return new ZSkillBuilder()
      .id("nunit")
      .name("NUnit")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static nodeJs(): IZSkill {
    return new ZSkillBuilder()
      .id("nodejs")
      .name("Node.js")
      .tool()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static git(): IZSkill {
    return new ZSkillBuilder().id("git").name("Git").tool().expert().build();
  }

  @ZTag(KnownSkill)
  public static visualStudio(): IZSkill {
    return new ZSkillBuilder()
      .id("visual-studio")
      .name("Visual Studio")
      .tool()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static visualStudioCode(): IZSkill {
    return new ZSkillBuilder()
      .id("visual-studio-code")
      .name("Visual Studio Code")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static sqlServer(): IZSkill {
    return new ZSkillBuilder()
      .id("sql-server")
      .name("Microsoft SQL Server")
      .tool()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static docker(): IZSkill {
    return new ZSkillBuilder()
      .id("docker")
      .name("Docker")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static vite(): IZSkill {
    return new ZSkillBuilder()
      .id("vite")
      .name("Vite")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static yarn(): IZSkill {
    return new ZSkillBuilder()
      .id("yarn")
      .name("Yarn")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static eslint(): IZSkill {
    return new ZSkillBuilder()
      .id("eslint")
      .name("ESLint")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static mongoDb(): IZSkill {
    return new ZSkillBuilder()
      .id("mongodb")
      .name("MongoDB")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static postgreSql(): IZSkill {
    return new ZSkillBuilder()
      .id("postgresql")
      .name("PostgreSQL")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static redis(): IZSkill {
    return new ZSkillBuilder()
      .id("redis")
      .name("Redis")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static moduleFederation(): IZSkill {
    return new ZSkillBuilder()
      .id("module-federation")
      .name("Module Federation")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static karma(): IZSkill {
    return new ZSkillBuilder()
      .id("karma")
      .name("Karma")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static gradle(): IZSkill {
    return new ZSkillBuilder()
      .id("gradle")
      .name("Gradle")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static aws(): IZSkill {
    return new ZSkillBuilder()
      .id("aws")
      .name("Amazon Web Services (AWS)")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static azure(): IZSkill {
    return new ZSkillBuilder()
      .id("azure")
      .name("Microsoft Azure")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static gcp(): IZSkill {
    return new ZSkillBuilder()
      .id("gcp")
      .name("Google Cloud Platform (GCP)")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static kubernetes(): IZSkill {
    return new ZSkillBuilder()
      .id("kubernetes")
      .name("Kubernetes")
      .cloud()
      .usedAtWorkSome()
      .build();
  }

  @ZTag(KnownSkill)
  public static systemArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id("system-architecture")
      .name("System Architecture")
      .engineering()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static platformArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id("platform-architecture")
      .name("Platform Architecture")
      .engineering()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static systemsDesign(): IZSkill {
    return new ZSkillBuilder()
      .id("systems-design")
      .name("Systems Design")
      .engineering()
      .expert()
      .build();
  }

  @ZTag(KnownSkill)
  public static eventDrivenArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id("event-driven-architecture")
      .name("Event-Driven Architecture")
      .engineering()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static testDrivenDevelopment(): IZSkill {
    return new ZSkillBuilder()
      .id("test-driven-development")
      .name("Test-Driven Development")
      .engineering()
      .canTrainOthers()
      .build();
  }

  @ZTag(KnownSkill)
  public static restApis(): IZSkill {
    return new ZSkillBuilder()
      .id("rest-apis")
      .name("REST APIs")
      .engineering()
      .usedAtWorkALot()
      .build();
  }

  @ZTag(KnownSkill)
  public static dataStructures(): IZSkill {
    return new ZSkillBuilder()
      .id("data-structures")
      .name("Data Structures")
      .engineering()
      .usedAtWorkALot()
      .build();
  }
}
