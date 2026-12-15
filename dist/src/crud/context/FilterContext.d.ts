import { ReactNode } from 'react';
import { FilterDefinition } from '../types';
type FilterContextValue = {
    registerFilter: (def: FilterDefinition) => () => void;
    filters: FilterDefinition[];
    values: Record<string, unknown>;
    setFilterValue: (source: string, value: unknown) => void;
    /** Changes several filters in one update. Empty values remove the filter. */
    setFilterValues: (changes: Record<string, unknown>) => void;
    clearFilters: () => void;
    /** Default debounce for `TextFilter` controls on this list (ms). */
    textFilterDebounceMs: number;
};
export declare function FilterContextProvider({ children, values, setFilterValue, setFilterValues, clearFilters, textFilterDebounceMs, }: {
    children: ReactNode;
    values: Record<string, unknown>;
    setFilterValue: (source: string, value: unknown) => void;
    /** Changes several filters in one update. Empty values remove the filter. */
    setFilterValues: (changes: Record<string, unknown>) => void;
    clearFilters: () => void;
    textFilterDebounceMs?: number;
}): import("react/jsx-runtime").JSX.Element;
export declare function useFilterContext(): FilterContextValue | null;
export declare function useRegisterFilter(def: FilterDefinition): void;
export {};
//# sourceMappingURL=FilterContext.d.ts.map