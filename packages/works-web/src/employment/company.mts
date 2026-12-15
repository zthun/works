import { cloneDeep, isUndefined, omitBy } from "lodash-es";

import type { ZCompanyId } from "./company-id.mjs";

/** An employer and the branding used on its employment tile. */
export interface IZCompany {
  /** Company identifier shared by records for this employer. */
  _id?: string;
  /** Employer name displayed beside the logo. */
  name?: string;
  /** Image URL for the company logo. */
  logo?: string;
  /** URL to open when the tile is activated. */
  website?: string;
}

/** Builds employer profiles with chainable setters. Undefined fields are omitted. */
export class ZCompanyBuilder {
  /** Frozen fallback for a tile without an employer. */
  public static readonly Empty = Object.freeze(new ZCompanyBuilder().build());

  private readonly _company: IZCompany = {};

  /**
   * Sets the identifier.
   *
   * @param id -
   *        Company identifier shared by records for this employer.
   *
   * @returns
   *        This builder.
   */
  public id(id?: ZCompanyId): this {
    this._company._id = id;
    return this;
  }

  /**
   * Sets the name.
   *
   * @param name -
   *        Employer name displayed beside the logo.
   *
   * @returns
   *        This builder.
   */
  public name(name?: string): this {
    this._company.name = name;
    return this;
  }

  /**
   * Sets the logo.
   *
   * @param logo -
   *        Image URL for the company logo.
   *
   * @returns
   *        This builder.
   */
  public logo(logo?: string): this {
    this._company.logo = logo;
    return this;
  }

  /**
   * Sets the website.
   *
   * @param website -
   *        URL to open when the tile is activated.
   *
   * @returns
   *        This builder.
   */
  public website(website?: string): this {
    this._company.website = website;
    return this;
  }

  /**
   * Builds the company record from the current settings.
   *
   * @returns
   *        An independent copy with undefined fields omitted.
   */
  public build(): IZCompany {
    const clone = cloneDeep(this._company);
    return omitBy(clone, isUndefined) as IZCompany;
  }
}
