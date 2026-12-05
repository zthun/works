import { ZCircusActBuilder, ZCircusComponentModel } from "@zthun/cirque";

export class ZProjectTileComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZProjectTile-root";

  public async click(): Promise<void> {
    const action = new ZCircusActBuilder().click().build();
    await this.driver.perform(action);
  }
}
