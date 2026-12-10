import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";
import { ZSuspenseComponentModel } from "@zthun/fashion-boutique";
import { firstTruthy, required } from "@zthun/helpful-fn";

import type { IZSkill, ZSkillRanking, ZSkillType } from "./skill.mjs";
import { ZSkillBuilder } from "./skill.mjs";
import { castSkillId } from "./skill-id.mjs";

export class ZSkillsCardComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZSkillsCard-root";

  public async skills(): Promise<IZSkill[]> {
    const items = await this.driver.query(".ZSkillsCard-skill");
    const type = await required(this.driver.attribute<ZSkillType>("data-name"));

    return Promise.all(
      items.map(async (item) => {
        const _id = await item.attribute("data-skill");
        const ranking = await item.attribute("data-ranking", "undefined");
        const nameElement = await item.select(".ZSkillsCard-skill-name");
        const name = await nameElement.text();

        return new ZSkillBuilder()
          .id(firstTruthy(undefined, castSkillId(_id)))
          .name(name)
          .ranking(firstTruthy(undefined, +ranking as ZSkillRanking))
          .type(type)
          .build();
      }),
    );
  }

  public async loading() {
    const suspense = await ZCircusBy.optional(
      this.driver,
      ZSuspenseComponentModel,
    );
    return suspense != null;
  }

  public async load() {
    await this.driver.wait(() => this.loading().then((l) => !l));
  }
}
