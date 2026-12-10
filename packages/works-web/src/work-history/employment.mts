import type { IZAddress } from "@zthun/helpful-fn";
import { isUndefined, omitBy } from "lodash-es";

import type { IZCompany } from "./company.mjs";
import type { IZRole } from "./role.mjs";

export enum ZEmploymentLocation {
  OnSite = "onsite",
  Hybrid = "hybrid",
  Remote = "remote",
}

export interface IZEmployment {
  _id?: string;
  company?: IZCompany;
  headquarters?: IZAddress;
  location?: ZEmploymentLocation;
  roles?: IZRole[];
}

export class ZEmploymentBuilder {
  private readonly _employment: IZEmployment = {};

  public id(id?: string): this {
    this._employment._id = id;
    return this;
  }

  public company(company?: IZCompany): this {
    this._employment.company = structuredClone(company);
    return this;
  }

  public headquarters(headquarters?: IZAddress): this {
    this._employment.headquarters = structuredClone(headquarters);
    return this;
  }

  public location(location?: ZEmploymentLocation): this {
    this._employment.location = location;
    return this;
  }

  public onSite = this.location.bind(this, ZEmploymentLocation.OnSite);
  public hybrid = this.location.bind(this, ZEmploymentLocation.Hybrid);
  public remote = this.location.bind(this, ZEmploymentLocation.Remote);

  public roles(roles?: readonly IZRole[]): this {
    this._employment.roles = structuredClone(roles?.slice());
    return this;
  }

  public role(role: IZRole | readonly IZRole[]): this {
    const roles = this._employment.roles ?? [];
    return this.roles(roles.concat(role));
  }

  public build(): IZEmployment {
    const clone = structuredClone(this._employment);
    return omitBy(clone, isUndefined) as IZEmployment;
  }
}
