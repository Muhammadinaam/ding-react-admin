import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  compactFilters,
  listFilterStorageKey,
  readListFilters,
  writeListFilters,
} from "./listFilterStorage";

const store = new Map<string, string>();

beforeEach(() => {
  store.clear();
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, value);
    },
    clear: () => {
      store.clear();
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("listFilterStorage", () => {
  it("stores filters for a list pathname", () => {
    writeListFilters("/hr/employees", { status: "ACTIVE", branch: 4 });
    expect(localStorage.getItem(listFilterStorageKey("/hr/employees"))).toBe(
      JSON.stringify({ status: "ACTIVE", branch: 4 }),
    );
    expect(readListFilters("/hr/employees")).toEqual({ status: "ACTIVE", branch: 4 });
    expect(readListFilters("/hr/departments")).toBeNull();
  });

  it("stores an empty set so a cleared list stays cleared", () => {
    writeListFilters("/hr/employees", { status: "ACTIVE" });
    writeListFilters("/hr/employees", {});
    expect(readListFilters("/hr/employees")).toEqual({});
  });

  it("drops empty filter values", () => {
    expect(compactFilters({ status: "ACTIVE", branch: "", name: null, closed: false })).toEqual({
      status: "ACTIVE",
      closed: false,
    });
  });
});
