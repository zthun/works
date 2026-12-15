import { ZCircusBy } from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZDataRequestBuilder, ZDataSourceStatic } from "@zthun/helpful-query";
import type { Mocked } from "vitest";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { mock } from "vitest-mock-extended";

import { type IZProject, ZProjectKnown } from "./project.mjs";
import { ZProjectsPageComponentModel } from "./projects-page.cm.mjs";
import { ZProjectsPage } from "./projects-page.js";
import type { IZProjectsService } from "./projects-service.mjs";
import { ZProjectsServiceContext } from "./projects-service.mjs";

describe("ZProjectsPage", () => {
  let helpful: IZProject;
  let fashion: IZProject;
  let projects: Mocked<IZProjectsService>;

  async function createTestTarget() {
    const element = (
      <ZProjectsServiceContext value={projects}>
        <ZProjectsPage />
      </ZProjectsServiceContext>
    );
    const driver = await new ZCircusSetupRenderer(element).setup();
    const target = await ZCircusBy.first(driver, ZProjectsPageComponentModel);
    const grid = await target.grid();
    const suspense = await grid.suspense();
    await suspense.load();

    return target;
  }

  beforeEach(() => {
    fashion = ZProjectKnown.fashion();
    helpful = ZProjectKnown.helpful();

    const _projects = new ZDataSourceStatic([helpful, fashion]);

    projects = mock<IZProjectsService>();
    projects.count.mockImplementation((r) => _projects.count(r));
    projects.retrieve.mockImplementation((r) => _projects.retrieve(r));
  });

  it("should render the projects list", async () => {
    // Arrange.
    const target = await createTestTarget();
    const expected = await projects.retrieve(new ZDataRequestBuilder().build());

    // Act.
    const actual = await target.projects();

    // Assert.
    expect(actual.length).toEqual(expected.length);
  });

  it("should open the github page for the project when the tile is clicked", async () => {
    // Arrange.
    const target = await createTestTarget();
    vi.spyOn(globalThis, "open");

    // Act.
    const _fashion = await target.project(fashion._id);
    await _fashion!.click();

    // Assert.
    expect(globalThis.open).toHaveBeenCalledWith(fashion.source, "_blank");
  });
});
