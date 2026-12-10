import { ArrowLeftOutlined, ArrowRightOutlined } from "@ant-design/icons";
import { Breadcrumb, Button, Card, Space, Tooltip } from "antd";
import { type FieldValues } from "react-hook-form";
import { useEffect, type ReactNode } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { usePermissions } from "../context/PermissionsProvider";
import type { ResourcePermissions } from "../permissions/resourcePermissions";
import { checkResourcePermission } from "../permissions/resourcePermissions";
import { ResourceRecordForm } from "./ResourceRecordForm";
import { useAdminLabels, useIsRtl } from "../i18n/AdminLocaleProvider";

export type ResourceFormProps<T extends FieldValues> = {
  resource: string;
  title: string;
  listPath: string;
  children: ReactNode;
  defaultValues?: Partial<T>;
  onSaved?: (record: T) => void;
  stayOnPage?: boolean;
  /** Permission strings for create vs edit. Omit to allow all (demos only). */
  permissions?: Pick<ResourcePermissions, "add" | "change">;
  /** Read-only for these values (e.g. a posted document): no Save, Cancel reads Back. */
  readOnly?: (values: T) => boolean;
};

/**
 * Create/edit page — Card chrome around {@link ResourceRecordForm}.
 */
export function ResourceForm<T extends FieldValues & { id?: unknown }>({
  resource,
  title,
  listPath,
  children,
  defaultValues,
  onSaved,
  stayOnPage,
  permissions,
  readOnly,
}: ResourceFormProps<T>) {
  const { labels, t } = useAdminLabels();
  const isRtl = useIsRtl();
  const { id } = useParams();
  const isNew = id === "new" || !id;
  const can = usePermissions();
  const navigate = useNavigate();

  useEffect(() => {
    if (!permissions) return;
    const slot = isNew ? "add" : "change";
    if (!checkResourcePermission(can, permissions, slot)) {
      navigate(listPath, { replace: true });
    }
  }, [permissions, isNew, can, navigate, listPath]);

  const canSave = permissions
    ? checkResourcePermission(can, permissions, isNew ? "add" : "change")
    : true;

  return (
    <Card
      title={
        <Space>
          <Tooltip title={t("backTo", { title })}>
            <Link to={listPath} aria-label={t("backTo", { title })}>
              <Button
                type="text"
                icon={isRtl ? <ArrowRightOutlined /> : <ArrowLeftOutlined />}
              />
            </Link>
          </Tooltip>
          <Breadcrumb
            items={[
              { title: <Link to={listPath}>{title}</Link> },
              { title: isNew ? labels.new : labels.edit },
            ]}
          />
        </Space>
      }
    >
      <ResourceRecordForm<T>
        resource={resource}
        id={id}
        defaultValues={defaultValues}
        canSave={canSave}
        cancelHref={listPath}
        readOnly={readOnly}
        onCancel={() => navigate(listPath)}
        onSuccess={(saved) => {
          onSaved?.(saved);
          if (!stayOnPage) navigate(listPath);
        }}
      >
        {children}
      </ResourceRecordForm>
    </Card>
  );
}
