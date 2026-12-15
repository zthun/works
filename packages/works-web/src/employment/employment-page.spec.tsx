import {
  type IZCircusDriver,
  type IZCircusSetup,
  ZCircusBy,
  ZCircusDestroy,
} from "@zthun/cirque";
import { ZCircusSetupRenderer } from "@zthun/cirque-du-react";
import { ZDataSourceStatic } from "@zthun/helpful-query";
import type { Mocked } from "vitest";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { mock } from "vitest-mock-extended";

import { ZSkillKnown } from "../skills/skill-known.mjs";
import { ZEmploymentKnown } from "./employment-known.mjs";
import { ZEmploymentPageComponentModel } from "./employment-page.cm.mjs";
import { ZEmploymentPage } from "./employment-page.js";
import type { IZEmploymentService } from "./employment-service.mjs";

describe("ZEmploymentPage", () => {
  const employments = ZEmploymentKnown.all();

  let _renderer: IZCircusSetup;
  let _driver: IZCircusDriver;
  let _employment: Mocked<IZEmploymentService>;

  beforeEach(() => {
    const employment = new ZDataSourceStatic(employments);

    _employment = mock<IZEmploymentService>();
    _employment.count.mockImplementation((r) => employment.count(r));
    _employment.retrieve.mockImplementation((r) => employment.retrieve(r));
  });

  afterEach(() => vi.resetAllMocks());
  afterEach(() => ZCircusDestroy.sequential(_driver, _renderer));

  const createTestTarget = async () => {
    const element = <ZEmploymentPage />;

    _renderer = new ZCircusSetupRenderer(element);
    _driver = await _renderer.setup();

    const page = await ZCircusBy.first(_driver, ZEmploymentPageComponentModel);
    const grid = await page.container();
    const suspense = await grid.suspense();
    await suspense.load();

    return page;
  };

  it("should render a tile for every employment", async () => {
    // Arrange.
    const target = await createTestTarget();

    // Act.
    const actual = await target.details();

    // Assert.
    expect(actual.length).toEqual(employments.length);
  });

  describe("Employment", () => {
    it("should render the company name", async () => {
      // Arrange.
      const target = await createTestTarget();
      const microtech = ZEmploymentKnown.microtechSystems();
      const _microtech = await target.detail(microtech._id!);

      // Act.
      const actual = await _microtech?.company();

      // Assert.
      expect(actual).toEqual(microtech.company?.name);
    });

    it("should open the company website in a new window when the tile is clicked", async () => {
      // Arrange.
      vi.spyOn(globalThis, "open").mockReturnValueOnce(null);
      const target = await createTestTarget();
      const gafEnergy = ZEmploymentKnown.gafEnergy();
      const _gafEnergy = await target.detail(gafEnergy._id!);

      // Act.
      await _gafEnergy?.goToCompanyWebsite();

      // Assert.
      expect(globalThis.open).toHaveBeenCalledWith(
        gafEnergy.company?.website,
        "_blank",
        "noopener",
      );
    });

    it("should render all roles for an employment tile", async () => {
      // Arrange.
      const target = await createTestTarget();
      const apriori = ZEmploymentKnown.apriori();
      const _apriori = await target.detail(apriori._id!);

      // Act.
      const actual = await _apriori?.roles();

      // Assert.
      expect(actual?.length).toEqual(apriori.roles?.length);
    });
  });

  describe("Role", () => {
    it("should render all responsibilities", async () => {
      // Arrange.
      const target = await createTestTarget();
      const apriori = ZEmploymentKnown.apriori();
      const card = await target.detail(apriori._id!);
      const roles = await card!.roles();

      // Act.
      const actual = await Promise.all(roles.map((r) => r.responsibilities()));

      // Assert.
      expect(actual).toEqual(apriori.roles?.map((r) => r.responsibilities));
    });

    it("should render all achievements", async () => {
      // Arrange.
      const target = await createTestTarget();
      const apriori = ZEmploymentKnown.apriori();
      const card = await target.detail(apriori._id!);
      const roles = await card!.roles();

      // Act.
      const actual = await Promise.all(roles.map((r) => r.achievements()));

      // Assert.
      expect(actual).toEqual(apriori.roles?.map((r) => r.achievements));
    });

    it("should show each role's skill names in order with their own fashions", async () => {
      // Arrange.
      const target = await createTestTarget();
      const apriori = ZEmploymentKnown.apriori();
      const tile = await target.detail(apriori._id!);
      const roles = await tile!.roles();
      const names = new Map(ZSkillKnown.all().map((s) => [s._id, s.name]));
      const expected = apriori.roles?.map((role) =>
        role.skills?.map((id) => ({ name: names.get(id), fashion: id })),
      );

      // Act.
      const actual = () => Promise.all(roles.map((role) => role.skills()));

      // Assert.
      await expect.poll(actual).toEqual(expected);
    });
  });
});
