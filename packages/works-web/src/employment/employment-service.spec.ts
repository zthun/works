import { ZDataRequestBuilder } from "@zthun/helpful-query";
import { describe, expect, it } from "vitest";

import { ZEmploymentKnown } from "./employment-known.mjs";
import { ZEmploymentService } from "./employment-service.mjs";

describe("ZEmploymentService", () => {
  const all = ZEmploymentKnown.all();

  const createTestTarget = () => new ZEmploymentService();

  describe("Count", () => {
    it("should return the total count of all employment records", async () => {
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
    it("should return the list of all employment records", async () => {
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
