import { Dayjs } from 'dayjs';
import { ReactNode } from 'react';
export type DateRangePreset = {
    label: ReactNode;
    value: [Dayjs, Dayjs];
};
export type DateRangeFilterProps = {
    /** Query parameter for the first day, e.g. `date__gte`. */
    fromSource: string;
    /** Query parameter for the last day, e.g. `date__lte`. */
    toSource: string;
    label?: string;
    /** Shortcuts shown beside the calendar, e.g. this month. */
    presets?: DateRangePreset[];
};
/** One control for a from/to pair. Both query parameters change in a single update. */
export declare function DateRangeFilter({ fromSource, toSource, label, presets }: DateRangeFilterProps): null;
//# sourceMappingURL=DateRangeFilter.d.ts.map