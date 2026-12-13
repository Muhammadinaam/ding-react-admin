import { describe, expect, it } from "vitest";
import { formatDateValue } from "./formatDateValue";

describe("formatDateValue", () => {
  it("shows a dash for empty values", () => {
    expect(formatDateValue(null)).toBe("—");
    expect(formatDateValue(undefined)).toBe("—");
    expect(formatDateValue("")).toBe("—");
  });

  it("keeps a date string as it is", () => {
    expect(formatDateValue("2026-12-13")).toBe("2026-12-13");
  });

  it("shows a Date with its year", () => {
    expect(formatDateValue(new Date(2026, 11, 13, 20, 53))).toBe("2026-12-13");
  });

  it("shows a date-time string as a local date", () => {
    const value = "2026-12-13T12:00:00Z";
    const local = new Date(value);
    const expected = `${local.getFullYear()}-${String(local.getMonth() + 1).padStart(2, "0")}-${String(local.getDate()).padStart(2, "0")}`;
    expect(formatDateValue(value)).toBe(expected);
  });

  it("does not break on values it cannot read", () => {
    expect(formatDateValue("not a date at all")).toBe("not a date");
    expect(formatDateValue(new Date("x"))).toBe("—");
  });
});
