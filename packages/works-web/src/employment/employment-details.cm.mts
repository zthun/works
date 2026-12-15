import type { IZCircusDriver } from "@zthun/cirque";
import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";

import { ZEmploymentRoleDetailsComponentModel } from "./employment-role-details.cm.mjs";

export class ZEmploymentDetailsComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentCard-root";

  private async _company(): Promise<IZCircusDriver> {
    return this.driver.select(".ZEmploymentCard-company-name");
  }

  public async company(): Promise<string> {
    const name = await this._company();
    return name.text();
  }

  public async roles(): Promise<ZEmploymentRoleDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentRoleDetailsComponentModel);
  }

  public async goToCompanyWebsite(): Promise<void> {
    const company = await this._company();
    const act = new ZCircusActBuilder().click().build();
    await company.perform(act);
  }
}
