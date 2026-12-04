import { describe, expect, it } from "vitest";
import { defaultAdminLabels, formatLabel } from "./labels";

describe("formatLabel", () => {
  it("returns the template unchanged without vars", () => {
    expect(formatLabel("Save")).toBe("Save");
  });

  it("replaces named placeholders", () => {
    expect(
      formatLabel(defaultAdminLabels.selectedOfTotal, { selected: 2, total: 10 }),
    ).toBe("2 of 10 selected");
  });

  it("leaves unknown placeholders in place", () => {
    expect(formatLabel("{a} and {b}", { a: "x" })).toBe("x and {b}");
  });
});
