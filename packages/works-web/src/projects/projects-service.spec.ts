import { ZDataRequestBuilder } from "@zthun/helpful-query";
import { describe, expect, it } from "vitest";

import { ZProjectKnown } from "./project-known.mjs";
import { ZProjectsService } from "./projects-service.mjs";

describe("ZProjectsService", () => {
  const all = ZProjectKnown.all();

  const createTestTarget = () => new ZProjectsService();

  describe("Count", () => {
    it("should return the total count of all projects", async () => {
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
    it("should return the list of all projects", async () => {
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
