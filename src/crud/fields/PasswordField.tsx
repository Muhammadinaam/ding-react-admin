import { Input } from "antd";
import { useWatch } from "react-hook-form";
import type { FieldSourceProps, FieldRules } from "../types";
import { FieldWrapper } from "./FieldWrapper";
import { useAdminLabels } from "../../i18n/AdminLocaleProvider";

export type PasswordFieldProps = FieldSourceProps & {
  name?: string;
  required?: boolean;
  rules?: FieldRules;
  /** When set, renders a second field and validates it matches `source`. */
  confirmSource?: string;
  confirmLabel?: string;
  autoComplete?: string;
  hideLabel?: boolean;
};

function PasswordInputField({
  source,
  name,
  label,
  required,
  rules,
  autoComplete,
  hideLabel,
  hidden,
}: PasswordFieldProps) {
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
      {({ value, onChange, onBlur, disabled }) => (
        <Input.Password
          value={value as string | undefined}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
          disabled={disabled}
          autoComplete={autoComplete}
        />
      )}
    </FieldWrapper>
  );
}

export function PasswordField({
  source,
  name,
  label,
  required,
  rules,
  confirmSource,
  confirmLabel,
  autoComplete = "new-password",
  hideLabel,
  hidden,
}: PasswordFieldProps) {
  const password = useWatch({ name: name ?? source, disabled: !confirmSource });
  const { labels } = useAdminLabels();

  if (!confirmSource) {
    return (
      <PasswordInputField
        source={source}
        name={name}
        label={label}
        required={required}
        rules={rules}
        autoComplete={autoComplete}
        hideLabel={hideLabel}
        hidden={hidden}
      />
    );
  }

  return (
    <>
      <PasswordInputField
        source={source}
        name={name}
        label={label}
        required={required}
        rules={rules}
        autoComplete={autoComplete}
        hideLabel={hideLabel}
        hidden={hidden}
      />
      <PasswordInputField
        source={confirmSource}
        label={confirmLabel ?? labels.confirmPassword}
        required={required}
        autoComplete={autoComplete}
        hideLabel={hideLabel}
        rules={{
          validate: (value: string) =>
            !password || value === password || labels.passwordsDoNotMatch,
        }}
        hidden={hidden}
      />
    </>
  );
}
