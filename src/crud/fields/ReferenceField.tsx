import { Select } from "antd";
import type { CSSProperties } from "react";
import { useMemo, useState } from "react";
import type {
  FieldSourceProps,
  ChoiceOption,
  FieldRules,
  ReferenceProps,
} from "../types";
import { valueAsId, resolveOptionLabel } from "../utils/choiceSelectionUtils";
import { resolveLabelSourcePath } from "../utils/resolveLabelSourcePath";
import { useFormPathValue } from "../utils/useFormPathValue";
import { referenceSelectDropdownProps } from "../utils/referenceSelectDropdownProps";
import { referenceSelectNotFoundContent } from "../utils/referenceSelectNotFoundContent";
import {
  referenceSelectDisplayValue,
  referenceSelectSelectedProps,
} from "../utils/referenceSelectSelectedProps";
import { useChoices } from "../utils/useChoices";
import { FieldWrapper } from "./FieldWrapper";
import { ReferenceInputActions } from "./ReferenceInputActions";
import type { ResourcePermissions } from "../../permissions/resourcePermissions";
import type { ReactNode } from "react";

export type ReferenceFieldProps = FieldSourceProps &
  ReferenceProps & {
    name?: string;
    required?: boolean;
    rules?: FieldRules;
    search?: boolean;
    disabled?: boolean;
    hideLabel?: boolean;
    /** Applied to the underlying Select / input control. */
    inputStyle?: CSSProperties;
    /** Called after the value changes (e.g. to update dependent fields). */
    onValueChange?: (
      value: unknown,
      option: ChoiceOption | undefined,
      meta: { name: string },
    ) => void;
    /** Form fields shown in the add/edit modal. Omit to hide action buttons. */
    referenceForm?: ReactNode;
    /** Permissions for add/edit buttons (`add` and `change` slots). */
    referencePermissions?: ResourcePermissions;
    referenceTitle?: string;
    referenceDefaultValues?: Record<string, unknown>;
    referenceModalWidth?: number;
    /** When false, hide add/edit buttons. Default true when `referenceForm` is set. */
    referenceActions?: boolean;
    popupMatchSelectWidth?: boolean | number;
    popupMinWidth?: number;
  };

type ReferenceFieldSelectProps = Omit<
  ReferenceFieldProps,
  "source" | "label" | "required" | "rules" | "hideLabel" | "name"
> & {
  value: unknown;
  onChange: (value: unknown) => void;
  disabled?: boolean;
  fieldName: string;
  selectedRecords?: Record<string, unknown> | Record<string, unknown>[];
  selectedLabels?: unknown;
};

function ReferenceFieldSelect({
  reference,
  choices,
  optionLabel = "name",
  optionValue = "id",
  search,
  disabled,
  inputStyle,
  onValueChange,
  lazy = true,
  fetchSelected = true,
  value,
  onChange,
  fieldName,
  selectedRecords,
  selectedLabels,
  referenceForm,
  referencePermissions,
  referenceTitle,
  referenceDefaultValues,
  referenceModalWidth,
  referenceActions = true,
  popupMatchSelectWidth,
  popupMinWidth,
}: ReferenceFieldSelectProps) {
  const [searchText, setSearchText] = useState<string | undefined>();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const active = dropdownOpen || Boolean(searchText);
  const selectValue = valueAsId(value, optionValue);

  const { options, loading, selectedLoading, optionForValue, upsertOption } =
    useChoices(
      choices,
      reference,
      optionLabel,
      optionValue,
      search ? searchText : undefined,
      {
        lazy,
        active,
        selectedValues: value,
        selectedRecords,
        selectedLabels,
        fetchSelected,
      },
    );
  const selectState = referenceSelectSelectedProps(
    loading,
    selectedLoading,
    disabled,
  );

  const selectOptions = useMemo(
    () =>
      options.map((o) => ({
        label: o.label,
        value: o.value as string | number,
      })),
    [options],
  );

  // The modal's save response is the full record: show its label right away.
  const recordOption = (record: Record<string, unknown>): ChoiceOption => ({
    label: resolveOptionLabel(record, optionLabel),
    value: record[optionValue],
    record,
  });

  const applyRecord = (record: Record<string, unknown>) => {
    const option = recordOption(record);
    upsertOption(option);
    onChange(option.value);
    onValueChange?.(option.value, option, { name: fieldName });
  };

  const select = (
    <Select
      {...referenceSelectDropdownProps({ popupMatchSelectWidth, popupMinWidth })}
      value={referenceSelectDisplayValue(selectedLoading, selectValue, undefined)}
      onChange={(next) => {
        // Ant Design clear emits undefined; RHF Controller ignores that.
        const value = next ?? null;
        onChange(value);
        onValueChange?.(value, optionForValue(next), { name: fieldName });
      }}
      options={selectOptions}
      loading={selectState.loading}
      notFoundContent={referenceSelectNotFoundContent(selectState.loading)}
      showSearch={search}
      filterOption={search ? false : undefined}
      onSearch={search ? setSearchText : undefined}
      onOpenChange={(open) => {
        setDropdownOpen(open);
        if (!open) setSearchText(undefined);
      }}
      allowClear
      disabled={selectState.disabled}
      optionFilterProp="label"
      style={{ width: "100%", minWidth: 160, ...inputStyle }}
    />
  );

  if (!referenceActions) return select;

  return (
    <div style={{ display: "flex", gap: 8, width: "100%", alignItems: "flex-start" }}>
      <div style={{ flex: 1, minWidth: 0 }}>{select}</div>
      <ReferenceInputActions
        reference={reference}
        referenceForm={referenceForm}
        referencePermissions={referencePermissions}
        referenceTitle={referenceTitle}
        referenceDefaultValues={referenceDefaultValues}
        referenceModalWidth={referenceModalWidth}
        selectedId={selectValue}
        disabled={selectState.disabled}
        onCreated={applyRecord}
        onUpdated={(record) => upsertOption(recordOption(record))}
      />
    </div>
  );
}

export function ReferenceField({
  source,
  name,
  label,
  reference,
  choices,
  optionLabel = "name",
  optionValue = "id",
  required,
  rules,
  search,
  disabled: disabledProp,
  hideLabel,
  hidden,
  inputStyle,
  onValueChange,
  lazy = true,
  recordSource,
  labelSource,
  fetchSelected = true,
  referenceForm,
  referencePermissions,
  referenceTitle,
  referenceDefaultValues,
  referenceModalWidth,
  referenceActions = true,
  popupMatchSelectWidth,
  popupMinWidth,
}: ReferenceFieldProps) {
  const embeddedRecord = useFormPathValue(recordSource) as
    | Record<string, unknown>
    | undefined;

  const labelPath = labelSource
    ? resolveLabelSourcePath(labelSource, name, source)
    : undefined;
  const selectedLabels = useFormPathValue(labelPath);

  return (
    <FieldWrapper
      source={source}
      name={name}
      label={label}
      required={required}
      rules={rules}
      hideLabel={hideLabel}
      hidden={hidden}
    >
      {({ value, onChange, disabled, name: fieldName }) => (
        <ReferenceFieldSelect
          reference={reference}
          choices={choices}
          optionLabel={optionLabel}
          optionValue={optionValue}
          search={search}
          disabled={disabled || disabledProp}
          inputStyle={inputStyle}
          onValueChange={onValueChange}
          lazy={lazy}
          fetchSelected={
            fetchSelected && !(labelSource && selectedLabels === undefined)
          }
          value={value}
          onChange={onChange}
          fieldName={fieldName}
          selectedRecords={recordSource ? embeddedRecord : undefined}
          selectedLabels={labelSource ? selectedLabels : undefined}
          referenceForm={referenceForm}
          referencePermissions={referencePermissions}
          referenceTitle={referenceTitle}
          referenceDefaultValues={referenceDefaultValues}
          referenceModalWidth={referenceModalWidth}
          referenceActions={referenceActions}
          popupMatchSelectWidth={popupMatchSelectWidth}
          popupMinWidth={popupMinWidth}
        />
      )}
    </FieldWrapper>
  );
}
