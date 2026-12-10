import { ZCircusBy, ZCircusComponentModel } from "@zthun/cirque";

import { ZSkillType } from "./skill.mjs";
import { ZSkillsCardComponentModel } from "./skills-card.cm.mjs";

export class ZSkillsPageComponentModel extends ZCircusComponentModel {
  public static readonly Selector = ".ZSkillsPage-root";

  public [ZSkillType.Language](): Promise<ZSkillsCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZSkillsCardComponentModel,
      ZSkillType.Language,
    );
  }

  public [ZSkillType.Framework](): Promise<ZSkillsCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZSkillsCardComponentModel,
      ZSkillType.Framework,
    );
  }

  public [ZSkillType.Tool](): Promise<ZSkillsCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZSkillsCardComponentModel,
      ZSkillType.Tool,
    );
  }

  public [ZSkillType.Cloud](): Promise<ZSkillsCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZSkillsCardComponentModel,
      ZSkillType.Cloud,
    );
  }

  public [ZSkillType.Engineering](): Promise<ZSkillsCardComponentModel> {
    return ZCircusBy.first(
      this.driver,
      ZSkillsCardComponentModel,
      ZSkillType.Engineering,
    );
  }
}
