import type { IZAvatarDescriptor } from "@zthun/fashion-boutique";
import { isTagged, ZTag } from "@zthun/helpful-reflection";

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
   * The avatar for the project.
   */
  avatar?: IZAvatarDescriptor;

  /**
   * The source code for the project.
   */
  source?: string;
}

export class ZProjectBuilder {
  private _project: IZProject;

  public constructor() {
    this._project = {
      _id: "",
      name: "",
      description: "",
      kind: ZProjectKind.Other,
      technology: ZProjectTechnology.Other,
    };
  }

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

  public avatar(avatar: IZAvatarDescriptor): this {
    this._project.avatar = avatar;
    return this;
  }

  public source(source: string): this {
    this._project.source = source;
    return this;
  }

  public assign(other: Partial<IZProject>) {
    this._project = { ...this._project, ...other };
    return this;
  }

  public copy(other: IZProject) {
    this._project = { ...other };
    return this;
  }

  public build(): IZProject {
    return this._project;
  }
}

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
      .id("zthunworks-projects-janitor")
      .name("Janitor")
      .description(
        "Shared Linting, formatting, and build configurations. " +
          "I use this to keep codebases clean, consistent, and easy to setup",
      )
      .library()
      .node()
      .source("https://github.com/zthun/janitor")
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
      .id("zthunworks-projects-circus")
      .name("Circus")
      .description("My frontend testing framework for unit and e2e tests")
      .library()
      .node()
      .source("https://github.com/zthun/cirque")
      .build();
  }
}
