import { ZCircusComponentModel } from "@zthun/cirque";

export class ZEmploymentRoleDetailsComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZEmploymentRoleDetails-root";

  private async texts(selector: string): Promise<string[]> {
    const items = await this.driver.query(selector);
    return Promise.all(items.map((item) => item.text()));
  }

  public responsibilities(): Promise<string[]> {
    return this.texts(".ZEmploymentRoleDetails-responsibility");
  }

  public achievements(): Promise<string[]> {
    return this.texts(".ZEmploymentRoleDetails-achievement");
  }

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
