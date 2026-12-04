import { Alert } from "antd";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export type FormGlobalErrorsAlertProps = {
  errors: string[];
};

export function FormGlobalErrorsAlert({ errors }: FormGlobalErrorsAlertProps) {
  const { labels } = useAdminLabels();
  if (!errors.length) return null;

  if (errors.length === 1) {
    return (
      <Alert
        type="error"
        title={errors[0]}
        showIcon
        style={{ marginBottom: 16 }}
      />
    );
  }

  return (
    <Alert
      type="error"
      title={labels.couldNotSave}
      showIcon
      style={{ marginBottom: 16 }}
      description={
        <ul style={{ margin: 0, paddingInlineStart: 20 }}>
          {errors.map((msg) => (
            <li key={msg}>{msg}</li>
          ))}
        </ul>
      }
    />
  );
}
