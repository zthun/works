import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZEmploymentRoleDetailsComponentModel } from "./employment-role-details.cm.mjs";

export class ZEmploymentCardComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentCard-root";

  public async company(): Promise<string> {
    const name = await this.driver.select(".ZEmploymentCard-company-name");
    return name.text();
  }

  public async roles(): Promise<ZEmploymentRoleDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentRoleDetailsComponentModel);
  }
}
