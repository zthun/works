import type { IZCircusDriver, IZCircusSetup } from "@zthun/cirque";
import { ZCircusBy, ZCircusDestroy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import {
  ZDataRequestBuilder,
  ZDataSourceStatic,
  ZFilterBinaryBuilder,
} from "@zthun/helpful-query";
import type { Mocked } from "vitest";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { mock } from "vitest-mock-extended";

import { ZSkillType } from "./skill.mjs";
import { ZSkillsKnown } from "./skills-known.mjs";
import { ZSkillsPageComponentModel } from "./skills-page.cm.mjs";
import { ZSkillsPage } from "./skills-page.js";
import type { IZSkillsService } from "./skills-service.mjs";
import { ZSkillsServiceContext } from "./skills-service.mjs";

describe("ZSkillsPage", () => {
  const types = Object.values(ZSkillType);
  const source = new ZDataSourceStatic(ZSkillsKnown.all());

  let _renderer: IZCircusSetup;
  let _driver: IZCircusDriver;

  let skills: Mocked<IZSkillsService>;

  beforeEach(() => {
    skills = mock<IZSkillsService>();
    skills.count.mockImplementation((r) => source.count(r));
    skills.retrieve.mockImplementation((r) => source.retrieve(r));
  });

  afterEach(() => ZCircusDestroy.sequential(_driver, _renderer));

  async function createTestTarget() {
    const element = (
      <ZSkillsServiceContext value={skills}>
        <ZSkillsPage />
      </ZSkillsServiceContext>
    );

    _renderer = new ZCircusSetupRenderer(element);
    _driver = await _renderer.setup();

    return ZCircusBy.first(_driver, ZSkillsPageComponentModel);
  }

  it.each(types)(
    "should render an error if loading skills fails for $s",
    async (type) => {
      // Arrange.
      const expected = "Here be dragons!";
      skills.retrieve.mockRejectedValue(new Error(expected));
      const target = await createTestTarget();
      const card = await target[type]();

      // Act.
      const actual = await card.driver.text();

      // Assert.
      expect(actual).toContain(expected);
    },
  );

  it.each(types)(
    "should render no skills listed yet for cards with no skills for %s",
    async (type) => {
      // Arrange.
      skills.retrieve.mockResolvedValue([]);
      const target = await createTestTarget();
      const card = await target[type]();
      const expected = "No skills listed yet.";

      // Act.
      const actual = await card.driver.text();

      // Assert.
      expect(actual).toContain(expected);
    },
  );

  it.each(types)(
    "should display only the matching skill type for %s",
    async (type) => {
      // Arrange.
      const target = await createTestTarget();
      const expected = await source.retrieve(
        new ZDataRequestBuilder()
          .filter(
            new ZFilterBinaryBuilder()
              .subject("type")
              .equal()
              .value(type)
              .build(),
          )
          .build(),
      );
      const card = await target[type]();

      // Act.
      await card.load();
      const actual = await card.skills();

      // Assert.
      expect(actual).toHaveLength(expected.length);
      expect(actual).toEqual(expect.arrayContaining(expected));
    },
  );
});
