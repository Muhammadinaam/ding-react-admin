import { useMemo } from "react";
import type { BaseSourceProps } from "../types";
import { columnDataIndex } from "../utils/columnDataIndex";
import { useRegisterColumn } from "../context/ListContext";
import { useAdminLabels } from "../../i18n/AdminLocaleProvider";

export type BooleanColumnProps = BaseSourceProps & {
  sortable?: boolean;
};

export function BooleanColumn({
  source,
  label,
  sortable = true,
}: BooleanColumnProps) {
  const { labels } = useAdminLabels();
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
        render: (v: boolean) => (v ? labels.yes : labels.no),
      }),
    }),
    [source, label, sortable, labels],
  );
  useRegisterColumn(def);
  return null;
}
