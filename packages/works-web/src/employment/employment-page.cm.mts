import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";

import { ZEmploymentDetailsComponentModel } from "./employment-details.cm.mjs";

export class ZEmploymentPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentPage-root";

  public container(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  public details(): Promise<ZEmploymentDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentDetailsComponentModel);
  }

  public detail(id: string): Promise<ZEmploymentDetailsComponentModel | null> {
    return ZCircusBy.optional(
      this.driver,
      ZEmploymentDetailsComponentModel,
      id,
    );
  }
}
