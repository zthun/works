import {
  ZCircusActBuilder,
  ZCircusBy,
  ZCircusComponentModel,
} from "@zthun/cirque";

import { ZEmploymentRoleDetailsComponentModel } from "./employment-role-details.cm.mjs";

/**
 * Gives UI tests access to the employment tile. Driver failures reject the returned promises.
 */
export class ZEmploymentDetailsComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZEmploymentDetails-root";

  /**
   * Reads the employer name.
   *
   * @returns
   *        The text of the company heading.
   *        The promise rejects if the driver cannot read the page.
   */
  public async company(): Promise<string> {
    const name = await this.driver.select(".ZEmploymentDetails-company-name");
    return name.text();
  }

  /**
   * Returns the rendered positions in display order.
   *
   * @returns
   *        The role models in display order.
   *        The promise rejects if the driver cannot read the page.
   */
  public async roles(): Promise<ZEmploymentRoleDetailsComponentModel[]> {
    return ZCircusBy.all(this.driver, ZEmploymentRoleDetailsComponentModel);
  }

  /**
   * Activates the tile to open the employer’s website.
   *
   * @returns
   *        A promise that resolves when the driver completes the click.
   *        The promise rejects if the driver cannot perform the click.
   */
  public async goToCompanyWebsite(): Promise<void> {
    const act = new ZCircusActBuilder().click().build();
    await this.driver.perform(act);
  }
}
