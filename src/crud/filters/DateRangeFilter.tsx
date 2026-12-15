import { DatePicker } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useMemo, type ReactNode } from "react";
import { useFilterContext, useRegisterFilter } from "../context/FilterContext";

export type DateRangePreset = { label: ReactNode; value: [Dayjs, Dayjs] };

export type DateRangeFilterProps = {
  /** Query parameter for the first day, e.g. `date__gte`. */
  fromSource: string;
  /** Query parameter for the last day, e.g. `date__lte`. */
  toSource: string;
  label?: string;
  /** Shortcuts shown beside the calendar, e.g. this month. */
  presets?: DateRangePreset[];
};

const toDay = (value: unknown) => (value ? dayjs(String(value)) : null);

function DateRangeControl({ fromSource, toSource, presets }: DateRangeFilterProps) {
  const ctx = useFilterContext();
  if (!ctx) return null;
  return (
    <DatePicker.RangePicker
      allowClear
      allowEmpty={[true, true]}
      presets={presets}
      value={[toDay(ctx.values[fromSource]), toDay(ctx.values[toSource])]}
      onChange={(range) =>
        ctx.setFilterValues({
          [fromSource]: range?.[0]?.format("YYYY-MM-DD"),
          [toSource]: range?.[1]?.format("YYYY-MM-DD"),
        })
      }
    />
  );
}

/** One control for a from/to pair. Both query parameters change in a single update. */
export function DateRangeFilter({ fromSource, toSource, label, presets }: DateRangeFilterProps) {
  const def = useMemo(
    () => ({
      key: fromSource,
      source: fromSource,
      label,
      render: () => (
        <DateRangeControl fromSource={fromSource} toSource={toSource} presets={presets} />
      ),
    }),
    [fromSource, toSource, label, presets],
  );
  useRegisterFilter(def);
  return null;
}
