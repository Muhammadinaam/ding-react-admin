import { describe, expect, it } from "vitest";
import { deleteEach } from "./deleteEach";

describe("deleteEach", () => {
  it("deletes every row", async () => {
    const removed: (string | number)[] = [];
    const result = await deleteEach([1, 2], async (id) => removed.push(id));
    expect(removed).toEqual([1, 2]);
    expect(result).toEqual({ done: 2, failed: 0 });
  });

  it("goes on after a refused row and keeps the first error", async () => {
    const removed: (string | number)[] = [];
    const result = await deleteEach(["a", "b", "c", "d"], async (id) => {
      if (id === "b" || id === "c") throw new Error(`${id} is posted`);
      removed.push(id);
    });
    expect(removed).toEqual(["a", "d"]);
    expect(result.done).toBe(2);
    expect(result.failed).toBe(2);
    expect((result.firstError as Error).message).toBe("b is posted");
  });
});
