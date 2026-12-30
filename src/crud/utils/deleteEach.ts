export type DeleteEachResult = {
  done: number;
  failed: number;
  firstError?: unknown;
};

/** Delete rows one after another. A refused row does not stop the others. */
export async function deleteEach(
  ids: (string | number)[],
  remove: (id: string | number) => Promise<unknown>,
): Promise<DeleteEachResult> {
  const result: DeleteEachResult = { done: 0, failed: 0 };
  for (const id of ids) {
    try {
      await remove(id);
      result.done += 1;
    } catch (error) {
      if (result.failed === 0) result.firstError = error;
      result.failed += 1;
    }
  }
  return result;
}
