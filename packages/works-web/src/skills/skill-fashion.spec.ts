import { describe, expect, it } from "vitest";

import { ZSkillFashions } from "./skill-fashion.mjs";
import { ZSkillKnown } from "./skill-known.mjs";

describe("ZSkillFashions", () => {
  it("should provide a distinct color for every known skill", () => {
    const skills = ZSkillKnown.all();
    const colors = skills.map(
      (skill) => ZSkillFashions.get(skill._id!)?.idle.foreground,
    );

    expect(colors).not.toContain(undefined);
    expect(new Set(colors).size).toEqual(skills.length);
  });
});
