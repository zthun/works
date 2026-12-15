import { ZCircusActBuilder, ZCircusComponentModel } from "@zthun/cirque";

/**
 * Gives UI tests access to the project tile. Driver failures reject the returned promises.
 */
export class ZProjectTileComponentModel extends ZCircusComponentModel {
  /** CSS selector for the component root. */
  public static readonly Selector = ".ZProjectTile-root";

  /**
   * Activates the tile to open the project source.
   *
   * @returns
   *        A promise that resolves when the driver completes the click.
   *        The promise rejects if the driver cannot perform the click.
   */
  public async click(): Promise<void> {
    const action = new ZCircusActBuilder().click().build();
    await this.driver.perform(action);
  }
}
