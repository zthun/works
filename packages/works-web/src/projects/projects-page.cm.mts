import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";

import { ZProjectTileComponentModel } from "./project-tile.cm.mjs";

export class ZProjectsPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZProjectsPage-root";

  public async grid(): Promise<ZGridViewComponentModel> {
    return ZCircusBy.first(this.driver, ZGridViewComponentModel);
  }

  public async projects(): Promise<ZProjectTileComponentModel[]> {
    return ZCircusBy.all(this.driver, ZProjectTileComponentModel);
  }

  public async project(id: string): Promise<ZProjectTileComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZProjectTileComponentModel, id);
  }
}
