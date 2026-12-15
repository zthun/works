import { isTagged, ZTag } from "@zthun/helpful-reflection";

import { type IZSkill, ZSkillBuilder } from "./skill.mjs";
import { castSkillId } from "./skill-id.mjs";

const KnownSkill = "known-skill";

/** Creates the skill catalog from factories tagged with `KnownSkill`. */
export class ZSkillKnown {
  /**
   * Calls every factory tagged with `KnownSkill`.
   *
   * @returns
   *        A new array containing one skill per tagged factory.
   */
  public static all(): IZSkill[] {
    return Object.getOwnPropertyNames(ZSkillKnown)
      .filter((name) => isTagged(KnownSkill, ZSkillKnown, name))
      .map((name) => ZSkillKnown[name] as () => IZSkill)
      .map((createSkill) => createSkill.call(ZSkillKnown));
  }

  /**
   * Creates the TypeScript skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 8.
   */
  @ZTag(KnownSkill)
  public static typescript(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("typescript"))
      .name("TypeScript")
      .language()
      .canTrainOthers()
      .build();
  }

  /**
   * Creates the JavaScript skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 8.
   */
  @ZTag(KnownSkill)
  public static javaScript(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("javascript"))
      .name("JavaScript")
      .language()
      .canTrainOthers()
      .build();
  }

  /**
   * Creates the C# skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 8.
   */
  @ZTag(KnownSkill)
  public static cSharp(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("c-sharp"))
      .name("C#")
      .language()
      .canTrainOthers()
      .build();
  }

  /**
   * Creates the Java skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static java(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("java"))
      .name("Java")
      .language()
      .expert()
      .build();
  }

  /**
   * Creates the SQL skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static sql(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("sql"))
      .name("SQL")
      .language()
      .expert()
      .build();
  }

  /**
   * Creates the HTML (including HTML5) skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static html(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("html"))
      .name("HTML (including HTML5)")
      .language()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the CSS skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static css(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("css"))
      .name("CSS")
      .language()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the XML skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static xml(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("xml"))
      .name("XML")
      .language()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Sass skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static sass(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("sass"))
      .name("Sass")
      .language()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Python skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static python(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("python"))
      .name("Python")
      .language()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the JSON skill entry.
   *
   * @returns
   *        A new skill in the language category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static json(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("json"))
      .name("JSON")
      .language()
      .expert()
      .build();
  }

  /**
   * Creates the React.js skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static react(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("react"))
      .name("React.js")
      .framework()
      .expert()
      .build();
  }

  /**
   * Creates the .NET skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 8.
   */
  @ZTag(KnownSkill)
  public static dotNet(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("dotnet"))
      .name(".NET")
      .framework()
      .canTrainOthers()
      .build();
  }

  /**
   * Creates the Angular skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static angular(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("angular"))
      .name("Angular")
      .framework()
      .expert()
      .build();
  }

  /**
   * Creates the NestJS skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static nestJs(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("nestjs"))
      .name("NestJS")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Spring Framework skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static spring(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("spring"))
      .name("Spring Framework")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the WPF skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static wpf(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("wpf"))
      .name("WPF")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Bootstrap skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static bootstrap(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("bootstrap"))
      .name("Bootstrap")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Vitest skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static vitest(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("vitest"))
      .name("Vitest")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Jest skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static jest(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("jest"))
      .name("Jest")
      .framework()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the JUnit skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static junit(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("junit"))
      .name("JUnit")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Mockito skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static mockito(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("mockito"))
      .name("Mockito")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the NUnit skill entry.
   *
   * @returns
   *        A new skill in the framework category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static nunit(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("nunit"))
      .name("NUnit")
      .framework()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Node.js skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static nodeJs(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("nodejs"))
      .name("Node.js")
      .tool()
      .expert()
      .build();
  }

  /**
   * Creates the Git skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static git(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("git"))
      .name("Git")
      .tool()
      .expert()
      .build();
  }

  /**
   * Creates the Visual Studio skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static visualStudio(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("visual-studio"))
      .name("Visual Studio")
      .tool()
      .expert()
      .build();
  }

  /**
   * Creates the Visual Studio Code skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static visualStudioCode(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("visual-studio-code"))
      .name("Visual Studio Code")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Microsoft SQL Server skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static sqlServer(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("sql-server"))
      .name("Microsoft SQL Server")
      .tool()
      .expert()
      .build();
  }

  /**
   * Creates the Docker skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static docker(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("docker"))
      .name("Docker")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Vite skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static vite(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("vite"))
      .name("Vite")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Yarn skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static yarn(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("yarn"))
      .name("Yarn")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the ESLint skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static eslint(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("eslint"))
      .name("ESLint")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the MongoDB skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static mongoDb(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("mongodb"))
      .name("MongoDB")
      .tool()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the PostgreSQL skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static postgreSql(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("postgresql"))
      .name("PostgreSQL")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Redis skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static redis(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("redis"))
      .name("Redis")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Module Federation skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static moduleFederation(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("module-federation"))
      .name("Module Federation")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Karma skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static karma(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("karma"))
      .name("Karma")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Gradle skill entry.
   *
   * @returns
   *        A new skill in the tool category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static gradle(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("gradle"))
      .name("Gradle")
      .tool()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the Amazon Web Services (AWS) skill entry.
   *
   * @returns
   *        A new skill in the cloud category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static aws(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("aws"))
      .name("Amazon Web Services (AWS)")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Microsoft Azure skill entry.
   *
   * @returns
   *        A new skill in the cloud category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static azure(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("azure"))
      .name("Microsoft Azure")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Google Cloud Platform (GCP) skill entry.
   *
   * @returns
   *        A new skill in the cloud category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static gcp(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("gcp"))
      .name("Google Cloud Platform (GCP)")
      .cloud()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Kubernetes skill entry.
   *
   * @returns
   *        A new skill in the cloud category with experience level 5.
   */
  @ZTag(KnownSkill)
  public static kubernetes(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("kubernetes"))
      .name("Kubernetes")
      .cloud()
      .usedAtWorkSome()
      .build();
  }

  /**
   * Creates the System Architecture skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static systemArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("system-architecture"))
      .name("System Architecture")
      .engineering()
      .expert()
      .build();
  }

  /**
   * Creates the Platform Architecture skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static platformArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("platform-architecture"))
      .name("Platform Architecture")
      .engineering()
      .expert()
      .build();
  }

  /**
   * Creates the Systems Design skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 7.
   */
  @ZTag(KnownSkill)
  public static systemsDesign(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("systems-design"))
      .name("Systems Design")
      .engineering()
      .expert()
      .build();
  }

  /**
   * Creates the Event-Driven Architecture skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static eventDrivenArchitecture(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("event-driven-architecture"))
      .name("Event-Driven Architecture")
      .engineering()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Test-Driven Development skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 8.
   */
  @ZTag(KnownSkill)
  public static testDrivenDevelopment(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("test-driven-development"))
      .name("Test-Driven Development")
      .engineering()
      .canTrainOthers()
      .build();
  }

  /**
   * Creates the REST APIs skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static restApis(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("rest-apis"))
      .name("REST APIs")
      .engineering()
      .usedAtWorkALot()
      .build();
  }

  /**
   * Creates the Data Structures skill entry.
   *
   * @returns
   *        A new skill in the engineering category with experience level 6.
   */
  @ZTag(KnownSkill)
  public static dataStructures(): IZSkill {
    return new ZSkillBuilder()
      .id(castSkillId("data-structures"))
      .name("Data Structures")
      .engineering()
      .usedAtWorkALot()
      .build();
  }
}
