import {
  DesktopOutlined,
  MoonOutlined,
  SunOutlined,
} from "@ant-design/icons";
import { Segmented } from "antd";
import type { SegmentedProps } from "antd";
import type { ThemeMode } from "../types";
import { useThemeMode } from "../context/AppThemeProvider";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export function ThemeSwitch() {
  const { mode, setMode } = useThemeMode();
  const { labels } = useAdminLabels();
  const options: SegmentedProps["options"] = [
    { label: labels.themeLight, value: "light", icon: <SunOutlined /> },
    { label: labels.themeDark, value: "dark", icon: <MoonOutlined /> },
    { label: labels.themeAuto, value: "system", icon: <DesktopOutlined /> },
  ];

  return (
    <Segmented
      size="small"
      value={mode}
      options={options}
      onChange={(v) => setMode(v as ThemeMode)}
    />
  );
}
