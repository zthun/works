import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";

import { ZProjectTileComponentModel } from "./project-tile.cm.mjs";

/**
 * Gives UI tests access to the Projects page. Driver failures reject the returned promises.
 */
export class ZProjectsPageComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZProjectsPage-root";

  /**
   * Returns the project grid.
   *
   * @returns
   *        The first grid model on the Projects page.
   *        The promise rejects if the driver cannot find the grid.
   */
  public async grid(): Promise<ZGridViewComponentModel> {
    return ZCircusBy.first(this.driver, ZGridViewComponentModel);
  }

  /**
   * Returns all rendered project tiles.
   *
   * @returns
   *        The project tile models in display order.
   *        The promise rejects if the driver cannot read the page.
   */
  public async projects(): Promise<ZProjectTileComponentModel[]> {
    return ZCircusBy.all(this.driver, ZProjectTileComponentModel);
  }

  /**
   * Finds a rendered project tile.
   *
   * @param id -
   *        The project record ID.
   *
   * @returns
   *        The tile model, or `null` if no tile matches.
   */
  public async project(id: string): Promise<ZProjectTileComponentModel | null> {
    return ZCircusBy.optional(this.driver, ZProjectTileComponentModel, id);
  }
}
