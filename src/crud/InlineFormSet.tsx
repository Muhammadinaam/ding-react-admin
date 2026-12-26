import { Button, Card, Space, Table, Typography } from "antd";
import { useFieldArray, useFormContext, type FieldValues } from "react-hook-form";
import { useMemo, type ReactNode } from "react";
import type {
  InlineColumnDef,
  InlineFormSetBaseProps,
  InlineRowContext,
} from "./types";
import { nestedFieldPath } from "./utils/nestedFieldPath";
import { getFormValue } from "./utils/getFormValue";
import { setFormValue } from "./utils/setFormValue";
import { useRegisterInlineField } from "./context/InlineFieldsRegistry";
import { useRegisterPayloadField } from "./context/PayloadFieldsContext";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";
import { useFormMetaOptional } from "./context/FormContext";

export type InlineFormSetLayout = "tabular" | "stacked";

export type InlineFormSetProps = InlineFormSetBaseProps & {
  columns: InlineColumnDef[];
};

export type InlineFormSetStackedProps = InlineFormSetBaseProps & {
  /** Field sources in each row — used when appending an empty row. */
  sources: string[];
  renderRow: (ctx: InlineRowContext) => ReactNode;
  /** Optional card title per row (defaults to "Item N"). */
  getCardTitle?: (ctx: InlineRowContext) => ReactNode;
  /** Optional content below the row list (e.g. combined preview). */
  footer?: ReactNode;
};

function emptyRow(sources: string[], defaults?: Record<string, unknown>) {
  const row: Record<string, unknown> = {};
  for (const source of sources) {
    // null, not undefined: react-hook-form shows the form's default value for an
    // undefined field, which would bring back a removed row's values.
    const value = defaults ? getFormValue(defaults, source) : undefined;
    setFormValue(row, source, value ?? null);
  }
  return row;
}

function useInlineRows(
  field: string,
  sources: string[],
  defaultRow?: Record<string, unknown>,
) {
  const { control } = useFormContext<FieldValues>();
  const { fields, append, remove } = useFieldArray({
    control,
    name: field,
    keyName: "rowKey",
  });

  const appendEmpty = () => append(emptyRow(sources, defaultRow));

  return { fields, remove, appendEmpty };
}

/** Tabular inline (Django TabularInline) — table with column headers. */
export function InlineFormSet({
  field,
  label,
  payloadKey,
  transformRows,
  columns,
  defaultRow,
}: InlineFormSetProps) {
  const { labels } = useAdminLabels();
  const sources = useMemo(
    () => columns.map((col) => col.source),
    [columns],
  );
  const { fields, remove, appendEmpty } = useInlineRows(field, sources, defaultRow);
  const readOnly = Boolean(useFormMetaOptional()?.disabled);

  useRegisterPayloadField(field);
  useRegisterInlineField(field, sources, payloadKey, transformRows);

  const tableColumns = useMemo(
    () =>
      columns.map((col) => ({
        title: col.label ?? col.source,
        key: col.source,
        width: col.width,
        onHeaderCell: () =>
          col.minWidth != null ? { style: { minWidth: col.minWidth } } : {},
        onCell: () =>
          col.minWidth != null ? { style: { minWidth: col.minWidth } } : {},
        render: (_: unknown, __: unknown, index: number) =>
          col.cell({
            name: nestedFieldPath(field, index, col.source),
            index,
            field,
          }),
      })),
    [columns, field],
  );

  return (
    <div style={{ marginTop: 24 }}>
      <Typography.Title level={5}>{label ?? labels.relatedItems}</Typography.Title>
      <Table
        size="small"
        pagination={false}
        scroll={{ x: "max-content" }}
        dataSource={fields.map((f) => ({ ...f, key: f.rowKey }))}
        columns={readOnly ? tableColumns : [
          ...tableColumns,
          {
            title: "",
            key: "__remove",
            width: 80,
            render: (_: unknown, __: unknown, index: number) => (
              <Button
                type="link"
                danger
                size="small"
                onClick={() => remove(index)}
              >
                {labels.remove}
              </Button>
            ),
          },
        ]}
      />
      {readOnly ? null : (
        <Button type="dashed" style={{ marginTop: 8 }} onClick={appendEmpty}>
          {labels.addRow}
        </Button>
      )}
    </div>
  );
}

/** Stacked inline (Django StackedInline) — each row in a card with field labels. */
export function InlineFormSetStacked({
  field,
  label,
  payloadKey,
  transformRows,
  sources,
  renderRow,
  getCardTitle,
  footer,
  defaultRow,
}: InlineFormSetStackedProps) {
  const { labels, t } = useAdminLabels();
  const { fields, remove, appendEmpty } = useInlineRows(field, sources, defaultRow);
  const readOnly = Boolean(useFormMetaOptional()?.disabled);

  useRegisterPayloadField(field);
  useRegisterInlineField(field, sources, payloadKey, transformRows);

  return (
    <div style={{ marginTop: 24 }}>
      <Typography.Title level={5}>{label ?? labels.relatedItems}</Typography.Title>
      <Space orientation="vertical" size="middle" style={{ width: "100%" }}>
        {fields.map((rowField, index) => {
          const rowContext = {
            field,
            index,
            name: (source: string) => nestedFieldPath(field, index, source),
          };
          return (
          <Card
            key={rowField.rowKey}
            size="small"
            title={getCardTitle?.(rowContext) ?? t("itemNumber", { number: index + 1 })}
            extra={readOnly ? null : (
              <Button
                type="link"
                danger
                size="small"
                onClick={() => remove(index)}
              >
                {labels.remove}
              </Button>
            )}
          >
            {renderRow(rowContext)}
          </Card>
          );
        })}
      </Space>
      {readOnly ? null : (
        <Button type="dashed" style={{ marginTop: 8 }} onClick={appendEmpty}>
          {labels.addItem}
        </Button>
      )}
      {footer}
    </div>
  );
}
