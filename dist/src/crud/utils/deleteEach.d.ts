export type DeleteEachResult = {
    done: number;
    failed: number;
    firstError?: unknown;
};
/** Delete rows one after another. A refused row does not stop the others. */
export declare function deleteEach(ids: (string | number)[], remove: (id: string | number) => Promise<unknown>): Promise<DeleteEachResult>;
//# sourceMappingURL=deleteEach.d.ts.map