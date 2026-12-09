import { isTagged, ZTag } from "@zthun/helpful-reflection";
import { isUndefined, omitBy } from "lodash-es";

/**
 * The type of project.
 */
export enum ZProjectKind {
  /**
   * Some other type.
   */
  Other = "other",

  /**
   * Shared library.
   */
  Library = "library",

  /**
   * Web application that runs in the browser.
   */
  Web = "web",

  /**
   * Desktop application.
   */
  Desktop = "desktop",

  /**
   * Command line application.
   */
  Console = "console",
}

/**
 * Technology definitions that are used to code a project.
 */
export enum ZProjectTechnology {
  /**
   * Other not specified here.
   */
  Other = "other",

  /**
   * JavaScript + Node
   */
  Node = "node",

  /**
   * Java
   */
  Java = "java",

  /**
   * .Net
   */
  DotNet = "dotnet",
}

/**
 * Represents a project that I've worked on.
 */
export interface IZProject {
  /**
   * The id of the project.
   */
  _id: string;

  /**
   * The project name.
   */
  name: string;

  /**
   * A short description of the project and what it is for.
   */
  description: string;

  /**
   * What kind of project it is.
   */
  kind: ZProjectKind;

  /**
   * The technology used to build and code the project.
   */
  technology: ZProjectTechnology;

  /**
   * The source code for the project.
   */
  source?: string;
}

/**
 * A builder for an IZProject.
 */
export class ZProjectBuilder {
  public static empty() {
    return new ZProjectBuilder().build();
  }

  private _project: IZProject = {
    _id: "",
    name: "",
    description: "",
    kind: ZProjectKind.Other,
    technology: ZProjectTechnology.Other,
  };

  public id(id: string): this {
    this._project._id = id;
    return this;
  }

  public name(name: string): this {
    this._project.name = name;
    return this;
  }

  public description(description: string): this {
    this._project.description = description;
    return this;
  }

  public kind(kind: ZProjectKind): this {
    this._project.kind = kind;
    return this;
  }

  public library = this.kind.bind(this, ZProjectKind.Library);
  public desktop = this.kind.bind(this, ZProjectKind.Desktop);
  public web = this.kind.bind(this, ZProjectKind.Web);
  public console = this.kind.bind(this, ZProjectKind.Console);

  public technology(technology: ZProjectTechnology): this {
    this._project.technology = technology;
    return this;
  }

  public java = this.technology.bind(this, ZProjectTechnology.Java);
  public node = this.technology.bind(this, ZProjectTechnology.Node);
  public dotnet = this.technology.bind(this, ZProjectTechnology.DotNet);

  public source(source: string): this {
    this._project.source = source;
    return this;
  }

  public build(): IZProject {
    const clone = structuredClone(this._project);

    return omitBy(clone, isUndefined) as IZProject;
  }
}

/**
 * A tag that specifies the known projects that are to be showcased.
 */
const KnownProject = "known-project";

/**
 * A collection of known projects.
 */
export class ZProjectKnown {
  /**
   * Retrieves all known implemented projects.
   *
   * @returns
   *        A new array of all known projects.
   */
  public static all(): IZProject[] {
    return Object.getOwnPropertyNames(ZProjectKnown)
      .filter((p) => isTagged(KnownProject, ZProjectKnown, p))
      .map((p) => ZProjectKnown[p])
      .map((fn) => fn as () => IZProject)
      .map((fn) => fn.call(null));
  }

  /**
   * https://github.com/zthun/janitor
   *
   * @returns
   *        The project for Janitor.
   */
  @ZTag(KnownProject)
  public static janitor() {
    return new ZProjectBuilder()
      .id("janitor")
      .name("Janitor")
      .description(
        "Janitor provides shared presets for linting, formatting, TypeScript, " +
          "and Vite builds and tests. Use them to set up new projects quickly " +
          "and keep settings consistent across codebases.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/janitor")
      .build();
  }

  /**
   * https://github.com/zthun/trilean
   *
   * @returns
   *        The project for Trilean.
   */
  @ZTag(KnownProject)
  public static trilean() {
    return new ZProjectBuilder()
      .id("trilean")
      .name("Trilean")
      .description(
        "Trilean adds a third state to true and false in JavaScript and TypeScript. " +
          "Use it to represent values that can be indeterminate, such as a partially " +
          "checked checkbox.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/trilean")
      .build();
  }

  /**
   * https://github.com/zthun/cirque
   *
   * @returns
   *        The project for Circus.
   */
  @ZTag(KnownProject)
  public static circus() {
    return new ZProjectBuilder()
      .id("circus")
      .name("Circus")
      .description(
        "Circus is a frontend testing framework that lets you define " +
          "how to interact with a UI component once and reuse those " +
          "interactions in both unit and end-to-end tests.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/cirque")
      .build();
  }

  /**
   * https://github.com/zthun/helpful
   *
   * @returns
   *      The project for Helpful.
   */
  @ZTag(KnownProject)
  public static helpful() {
    return new ZProjectBuilder()
      .id("helpful")
      .name("Helpful")
      .description(
        "Helpful collects reusable JavaScript and TypeScript utilities for everyday " +
          "tasks like filtering data, validating inputs, and managing state in React. " +
          "It saves you from writing the same helpers across projects.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/helpful")
      .build();
  }

  /**
   * https://github.com/zthun/webigail
   *
   * @returns
   *      The project for Webigail.
   */
  @ZTag(KnownProject)
  public static webigail() {
    return new ZProjectBuilder()
      .id("webigail")
      .name("Webigail")
      .description(
        "Webigail helps TypeScript apps build URLs and call HTTP and REST APIs. You can " +
          "swap in an in-memory client to test requests without contacting a live server.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/webigail")
      .build();
  }

  /**
   * https://github.com/zthun/lumberjacky
   *
   * @returns
   *      The project for Lumberjacky.
   */
  @ZTag(KnownProject)
  public static lumberjacky() {
    return new ZProjectBuilder()
      .id("lumberjacky")
      .name("Lumberjacky")
      .description(
        "Lumberjacky gives browser and server code a shared way to write logs. You can " +
          "send the same log entries to the console, NestJS, Sentry, or multiple " +
          "destinations.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/lumberjacky")
      .build();
  }

  /**
   * https://github.com/zthun/dalmart
   *
   * @returns
   *      The project for Dalmart.
   */
  @ZTag(KnownProject)
  public static dalmart() {
    return new ZProjectBuilder()
      .id("dalmart")
      .name("Dalmart")
      .description(
        "Dalmart gives TypeScript apps a common way to work with document and key-value " +
          "databases. You can write your data access code against shared interfaces and " +
          "choose an adapter for storage such as MongoDB or Redis.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/dalmart")
      .build();
  }

  /**
   * https://github.com/zthun/crumbtrail
   *
   * @returns
   *      The project for Crumbtrail.
   */
  @ZTag(KnownProject)
  public static crumbtrail() {
    return new ZProjectBuilder()
      .id("crumbtrail")
      .name("Crumbtrail")
      .description(
        "Crumbtrail helps Node.js apps find, read, and write files and watch directories " +
          "for changes. You can replace the file system in tests without touching files on disk.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/crumbtrail")
      .build();
  }

  /**
   * https://github.com/zthun/fashion
   *
   * @returns
   *      The project for Fashion.
   */
  @ZTag(KnownProject)
  public static fashion() {
    return new ZProjectBuilder()
      .id("fashion")
      .name("Fashion")
      .description(
        "Fashion helps you build React interfaces with reusable components, responsive " +
          "layouts, and consistent spacing. You can build a custom theme or start with " +
          "the included dark theme.",
      )
      .library()
      .node()
      .source("https://github.com/zthun/fashion")
      .build();
  }

  /**
   * https://github.com/zthun/bouncer
   *
   * @returns
   *      The project for Bouncer.
   */
  @ZTag(KnownProject)
  public static bouncer() {
    return new ZProjectBuilder()
      .id("bouncer")
      .name("Bouncer")
      .description(
        "Bouncer is a configurable reverse proxy that gives your local development " +
          "services a single entry point. It routes requests to the right service " +
          "based on the hostname and path.",
      )
      .console()
      .node()
      .source("https://github.com/zthun/bouncer")
      .build();
  }

  /**
   * https://github.com/zthun/pokedexii
   *
   * @returns
   *      The project for Pokedexii.
   */
  @ZTag(KnownProject)
  public static pokedexii() {
    return new ZProjectBuilder()
      .id("pokedexii")
      .name("Pokedexii")
      .description(
        "Pokedexii is a Pokémon encyclopedia you can host yourself. Look up species " +
          "and their varieties, see how types fare against each other, and explore " +
          "evolution chains.",
      )
      .web()
      .node()
      .source("https://github.com/zthun/pokedexii")
      .build();
  }
}
