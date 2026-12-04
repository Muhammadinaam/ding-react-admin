import { Button, Space, Typography } from "antd";
import type { ReactNode } from "react";
import { useFilterContext } from "./context/FilterContext";
import { hasFilterValue } from "./utils/listFilterStorage";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

function FilterBarUI() {
  const ctx = useFilterContext();
  const { labels } = useAdminLabels();
  if (!ctx || ctx.filters.length === 0) return null;
  const filtered = Object.values(ctx.values).some(hasFilterValue);

  return (
    <Space wrap size="middle" style={{ marginBottom: 16 }} align="end">
      {ctx.filters.map((f) => (
        <Space key={f.key} orientation="vertical" size={2}>
          {f.label ? (
            <Typography.Text type="secondary" style={{ fontSize: 12 }}>
              {f.label}
            </Typography.Text>
          ) : null}
          {f.render({
            value: ctx.values[f.source],
            onChange: (v) => ctx.setFilterValue(f.source, v),
          })}
        </Space>
      ))}
      {filtered ? (
        <Button type="link" onClick={ctx.clearFilters} style={{ paddingInline: 0 }}>
          {labels.clearFilters}
        </Button>
      ) : null}
    </Space>
  );
}

/** Wrap filter field components; renders filter controls above the table. */
export function FilterBar({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <FilterBarUI />
    </>
  );
}
