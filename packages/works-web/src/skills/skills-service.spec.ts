import { ZDataRequestBuilder } from "@zthun/helpful-query";
import { describe, expect, it } from "vitest";

import { ZSkillsKnown } from "./skills-known.mjs";
import { ZSkillsService } from "./skills-service.mjs";

describe("ZSkillsService", () => {
  const all = ZSkillsKnown.all();

  const createTestTarget = () => new ZSkillsService();

  describe("Count", () => {
    it("should return the total count of all skills", async () => {
      // Arrange.
      const target = createTestTarget();
      const request = new ZDataRequestBuilder().build();

      // Act.
      const actual = await target.count(request);

      // Assert.
      expect(actual).toEqual(all.length);
    });
  });

  describe("List", () => {
    it("should return the list of all skills", async () => {
      // Arrange.
      const target = createTestTarget();
      const request = new ZDataRequestBuilder().build();

      // Act.
      const actual = await target.retrieve(request);

      // Assert.
      expect(actual).toEqual(all);
    });
  });
});
