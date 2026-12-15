import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZGridViewComponentModel } from "@zthun/fashion-boutique";

import { ZEmploymentDetailsComponentModel } from "./employment-details.cm.mjs";

/**
 * Gives UI tests access to the Employment page. Driver failures reject the returned promises.
 */
export class ZEmploymentPageComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZEmploymentPage-root";

  /**
   * Returns the employment grid.
   *
   * @returns
   *        The first grid model on the Employment page.
   *        The promise rejects if the driver cannot find the grid.
   */
  public container(): Promise<ZGridViewComponentModel> {
    return ZCircusBy.first(this.driver, ZGridViewComponentModel);
  }

  /**
   * Returns all rendered employment tiles.
   *
   * @returns
   *        The employment tile models in display order.
   *        The promise rejects if the driver cannot read the page.
   */
  public details(): Promise<ZEmploymentDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentDetailsComponentModel);
  }

  /**
   * Finds a rendered employment tile.
   *
   * @param id -
   *        The employment record ID.
   *
   * @returns
   *        The tile model, or `null` if no tile matches.
   */
  public detail(id: string): Promise<ZEmploymentDetailsComponentModel | null> {
    return ZCircusBy.optional(
      this.driver,
      ZEmploymentDetailsComponentModel,
      id,
    );
  }
}
