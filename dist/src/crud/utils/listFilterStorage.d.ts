export declare function listFilterStorageKey(pathname: string): string;
export declare function readListFilters(pathname: string): Record<string, unknown> | null;
export declare function writeListFilters(pathname: string, filters: Record<string, unknown>): void;
export declare function hasFilterValue(value: unknown): boolean;
/** Drop empty entries so a cleared control is not stored as a filter. */
export declare function compactFilters(filters: Record<string, unknown>): Record<string, unknown>;
//# sourceMappingURL=listFilterStorage.d.ts.map