import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  compactFilters,
  listFilterStorageKey,
  readListFilters,
  touchListFilters,
  writeFilterMemory,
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
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  });
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("listFilterStorage", () => {
  it("stores filters for a list pathname", () => {
    writeListFilters("/hr/employees", { status: "ACTIVE", branch: 4 });
    expect(readListFilters("/hr/employees")).toEqual({ status: "ACTIVE", branch: 4 });
    expect(readListFilters("/hr/departments")).toBeNull();
  });

  it("stores an empty set so a cleared list stays cleared", () => {
    writeListFilters("/hr/employees", { status: "ACTIVE" });
    writeListFilters("/hr/employees", {});
    expect(readListFilters("/hr/employees")).toEqual({});
  });

  it("forgets filters after the chosen time", () => {
    vi.useFakeTimers();
    const afterSeconds = (seconds: number) => {
      writeListFilters("/hr/employees", { status: "ACTIVE" });
      vi.advanceTimersByTime(seconds * 1000);
      return readListFilters("/hr/employees");
    };
    expect(afterSeconds(59)).toEqual({ status: "ACTIVE" });
    expect(afterSeconds(61)).toBeNull();
    expect(localStorage.getItem(listFilterStorageKey("/hr/employees"))).toBeNull();
    writeFilterMemory("hour");
    expect(afterSeconds(3599)).toEqual({ status: "ACTIVE" });
    expect(afterSeconds(3601)).toBeNull();
    writeFilterMemory("always");
    expect(afterSeconds(1_000_000)).toEqual({ status: "ACTIVE" });
  });

  it("starts the time again when the user leaves the list", () => {
    vi.useFakeTimers();
    writeListFilters("/hr/employees", { status: "ACTIVE" });
    vi.advanceTimersByTime(300_000);
    touchListFilters("/hr/employees");
    vi.advanceTimersByTime(30_000);
    expect(readListFilters("/hr/employees")).toEqual({ status: "ACTIVE" });
  });

  it("keeps entries saved without a time only when set to always", () => {
    const key = listFilterStorageKey("/hr/employees");
    writeFilterMemory("always");
    localStorage.setItem(key, JSON.stringify({ status: "ACTIVE" }));
    expect(readListFilters("/hr/employees")).toEqual({ status: "ACTIVE" });
    writeFilterMemory("minute");
    expect(readListFilters("/hr/employees")).toBeNull();
  });

  it("drops empty filter values", () => {
    expect(compactFilters({ status: "ACTIVE", branch: "", name: null, closed: false })).toEqual({
      status: "ACTIVE",
      closed: false,
    });
  });
});
