import { ZCircusBy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { describe, expect, it } from "vitest";

import { ZAboutMePageComponentModel } from "./about-me-page.cm.mjs";
import { ZAboutMePage } from "./about-me-page.js";

describe("ZAboutMePage", () => {
  async function createTestTarget() {
    const element = <ZAboutMePage />;

    const driver = await new ZCircusSetupRenderer(element).setup();
    const target = await ZCircusBy.first(driver, ZAboutMePageComponentModel);

    return target;
  }

  it("should render the page", async () => {
    // Arrange.

    // Act.
    const target = await createTestTarget();

    // Assert.
    expect(target).toBeTruthy();
  });
});
