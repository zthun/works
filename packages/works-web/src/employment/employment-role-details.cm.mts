import { ZCircusComponentModel } from "@zthun/cirque";

/**
 * Gives UI tests access to the role details. Driver failures reject the returned promises.
 */
export class ZEmploymentRoleDetailsComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZEmploymentRoleDetails-root";

  /**
   * Reads text from elements within the role details.
   *
   * @param selector -
   *        The CSS selector for the elements to read.
   *
   * @returns
   *        The matching elements’ text in document order.
   *        The promise rejects if the driver cannot read the page.
   */
  private async texts(selector: string): Promise<string[]> {
    const items = await this.driver.query(selector);
    return Promise.all(items.map((item) => item.text()));
  }

  /**
   * Reads the responsibility paragraphs in display order.
   *
   * @returns
   *        The text of each responsibility, or an empty array if none appear.
   *        The promise rejects if the driver cannot read the page.
   */
  public responsibilities(): Promise<string[]> {
    return this.texts(".ZEmploymentRoleDetails-responsibility");
  }

  /**
   * Reads the achievement list in display order.
   *
   * @returns
   *        The achievement texts, or an empty array if none appear.
   *        The promise rejects if the driver cannot read the page.
   */
  public achievements(): Promise<string[]> {
    return this.texts(".ZEmploymentRoleDetails-achievement");
  }

  /**
   * Reads the label and fashion attribute of each rendered skill chip.
   *
   * @returns
   *        The name and `data-fashion` value of each chip in display order.
   *        The promise rejects if the driver cannot read the page.
   */
  public async skills() {
    const chips = await this.driver.query(".ZEmploymentSkills-skill");
    return Promise.all(
      chips.map(async (chip) => ({
        name: await chip.text(),
        fashion: await chip.attribute("data-fashion"),
      })),
    );
  }
}
