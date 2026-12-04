import { ColumnHeightOutlined, LayoutOutlined } from "@ant-design/icons";
import { Segmented } from "antd";
import type { SegmentedProps } from "antd";
import { useThemeMode } from "../context/AppThemeProvider";
import type { ThemeDensity } from "../types";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export function DensitySwitch() {
  const { density, setDensity } = useThemeMode();
  const { labels } = useAdminLabels();
  const options: SegmentedProps["options"] = [
    {
      label: labels.densityComfortable,
      value: "comfortable",
      icon: <LayoutOutlined />,
    },
    {
      label: labels.densityCompact,
      value: "compact",
      icon: <ColumnHeightOutlined />,
    },
  ];

  return (
    <Segmented
      size="small"
      value={density}
      options={options}
      onChange={(v) => setDensity(v as ThemeDensity)}
    />
  );
}
