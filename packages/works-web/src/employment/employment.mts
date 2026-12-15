import { isUndefined, omitBy } from "lodash-es";

import type { IZCompany } from "./company.mjs";
import type { IZRole } from "./role.mjs";

/** Where the work took place relative to the employer’s office. */
export enum ZEmploymentLocation {
  Onsite = "onsite",
  Hybrid = "hybrid",
  Remote = "remote",
}

/** A period of employment with one company. */
export interface IZEmployment {
  /** Unique identifier for the employment tile. */
  _id?: string;
  /** Employer whose branding and website appear on the tile. */
  company?: IZCompany;
  /** Work arrangement. The tile defaults to onsite. */
  location?: ZEmploymentLocation;
  /** Positions at this company in display order. */
  roles?: IZRole[];
}

/**
 * Builds employment records with chainable setters. Undefined fields are omitted.
 */
export class ZEmploymentBuilder {
  private readonly _employment: IZEmployment = {};

  /**
   * Sets the identifier.
   *
   * @param id -
   *        Unique identifier for the employment tile.
   *
   * @returns
   *        This builder.
   */
  public id(id?: string): this {
    this._employment._id = id;
    return this;
  }

  /**
   * Sets the company.
   *
   * @param company -
   *        Employer whose branding and website appear on the tile.
   *
   * @returns
   *        This builder.
   */
  public company(company?: IZCompany): this {
    this._employment.company = structuredClone(company);
    return this;
  }

  /**
   * Sets the location.
   *
   * @param location -
   *        Work arrangement. The tile defaults to onsite.
   *
   * @returns
   *        This builder.
   */
  public location(location?: ZEmploymentLocation): this {
    this._employment.location = location;
    return this;
  }

  /**
   * Sets the work arrangement to onsite.
   *
   * @returns
   *        This builder.
   */
  public onsite = this.location.bind(this, ZEmploymentLocation.Onsite);
  /**
   * Sets the work arrangement to hybrid.
   *
   * @returns
   *        This builder.
   */
  public hybrid = this.location.bind(this, ZEmploymentLocation.Hybrid);
  /**
   * Sets the work arrangement to remote.
   *
   * @returns
   *        This builder.
   */
  public remote = this.location.bind(this, ZEmploymentLocation.Remote);

  /**
   * Replaces the roles.
   *
   * @param roles -
   *        Positions at this company in display order.
   *
   * @returns
   *        This builder.
   */
  public roles(roles?: readonly IZRole[]): this {
    this._employment.roles = structuredClone(roles?.slice());
    return this;
  }

  /**
   * Appends positions to the existing list.
   *
   * @param role -
   *        One or more positions in display order.
   *
   * @returns
   *        This builder.
   */
  public role(role: IZRole | readonly IZRole[]): this {
    const roles = this._employment.roles ?? [];
    return this.roles(roles.concat(role));
  }

  /**
   * Builds the employment record from the current settings.
   *
   * @returns
   *        An independent copy with undefined fields omitted.
   */
  public build(): IZEmployment {
    const clone = structuredClone(this._employment);
    return omitBy(clone, isUndefined) as IZEmployment;
  }
}
