import { useMemo } from "react";
import type { BaseSourceProps } from "../types";
import { columnDataIndex } from "../utils/columnDataIndex";
import { formatDateValue } from "../utils/formatDateValue";
import { useRegisterColumn } from "../context/ListContext";

export type DateColumnProps = BaseSourceProps & {
  sortable?: boolean;
};

export function DateColumn({ source, label, sortable = true }: DateColumnProps) {
  const def = useMemo(
    () => ({
      key: source,
      source,
      label,
      sortable,
      buildColumn: () => ({
        title: label ?? source,
        dataIndex: columnDataIndex(source),
        key: source,
        sorter: sortable ? true : undefined,
        render: (v: unknown) => formatDateValue(v),
      }),
    }),
    [source, label, sortable],
  );
  useRegisterColumn(def);
  return null;
}
