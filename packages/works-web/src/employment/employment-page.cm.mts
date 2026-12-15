import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";

import { ZEmploymentCardComponentModel } from "./employment-card.cm.mjs";

export class ZEmploymentPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentPage-root";

  public grid(): Promise<ZGridViewComponentModel> {
    return Promise.resolve(new ZGridViewComponentModel(this.driver));
  }

  public cards(): Promise<ZEmploymentCardComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentCardComponentModel);
  }

  public card(id: string): Promise<ZEmploymentCardComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZEmploymentCardComponentModel, id);
  }
}
