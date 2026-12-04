import { Tooltip } from "antd";
import type { ReactNode } from "react";
import "./navMenu.css";
import { useIsRtl } from "../i18n/AdminLocaleProvider";

export type NavMenuLabelProps = {
  label: ReactNode;
  /** Plain-text tooltip shown on hover. */
  title: string;
};

export function NavMenuLabel({ label, title }: NavMenuLabelProps) {
  const isRtl = useIsRtl();
  if (!title) {
    return <span className="ding-admin-menu-label">{label}</span>;
  }

  return (
    <Tooltip
      title={title}
      placement={isRtl ? "left" : "right"}
      mouseEnterDelay={0}
      destroyOnHidden
    >
      <span className="ding-admin-menu-label">{label}</span>
    </Tooltip>
  );
}
