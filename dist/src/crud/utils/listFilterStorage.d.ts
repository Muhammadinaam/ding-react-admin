/** How long a list keeps its filters after the user leaves it. */
export type FilterMemory = "minute" | "hour" | "always";
export declare function readFilterMemory(): FilterMemory;
export declare function writeFilterMemory(memory: FilterMemory): void;
export declare function listFilterStorageKey(pathname: string): string;
export declare function readListFilters(pathname: string): Record<string, unknown> | null;
export declare function writeListFilters(pathname: string, filters: Record<string, unknown>): void;
/** Start the time again. Called when the user leaves the list. */
export declare function touchListFilters(pathname: string): void;
export declare function hasFilterValue(value: unknown): boolean;
/** Drop empty entries so a cleared control is not stored as a filter. */
export declare function compactFilters(filters: Record<string, unknown>): Record<string, unknown>;
//# sourceMappingURL=listFilterStorage.d.ts.map