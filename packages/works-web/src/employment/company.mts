import { cloneDeep, isUndefined, omitBy } from "lodash-es";

import type { ZCompanyId } from "./company-id.mjs";

export interface IZCompany {
  _id?: string;
  name?: string;
  logo?: string;
  website?: string;
}

export class ZCompanyBuilder {
  public static readonly Empty = Object.freeze(new ZCompanyBuilder().build());

  private readonly _company: IZCompany = {};

  public id(id?: ZCompanyId): this {
    this._company._id = id;
    return this;
  }

  public name(name?: string): this {
    this._company.name = name;
    return this;
  }

  public logo(logo?: string): this {
    this._company.logo = logo;
    return this;
  }

  public website(website?: string): this {
    this._company.website = website;
    return this;
  }

  public build(): IZCompany {
    const clone = cloneDeep(this._company);
    return omitBy(clone, isUndefined) as IZCompany;
  }
}
