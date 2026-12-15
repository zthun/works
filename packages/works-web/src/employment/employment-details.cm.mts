import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";

import { ZEmploymentRoleDetailsComponentModel } from "./employment-role-details.cm.mjs";

export class ZEmploymentDetailsComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentDetails-root";

  public async company(): Promise<string> {
    const name = await this.driver.select(".ZEmploymentDetails-company-name");
    return name.text();
  }

  public async roles(): Promise<ZEmploymentRoleDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentRoleDetailsComponentModel);
  }

  public async goToCompanyWebsite(): Promise<void> {
    const act = new ZCircusActBuilder().click().build();
    await this.driver.perform(act);
  }
}
