import { SettingOutlined } from "@ant-design/icons";
import { Button, Grid, Popover, Space, theme } from "antd";
import { DensitySwitch } from "./DensitySwitch";
import { FilterMemorySwitch } from "./FilterMemorySwitch";
import { ThemeSwitch } from "./ThemeSwitch";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export function ThemeToolbar() {
  const { token } = theme.useToken();
  const { labels } = useAdminLabels();
  const screens = Grid.useBreakpoint();
  const placement = screens.lg ? "bottomRight" : "bottom";

  return (
    <Popover
      placement={placement}
      trigger="click"
      content={
        <Space
          orientation="vertical"
          size="middle"
          style={{ minWidth: 240, maxWidth: "min(92vw, 320px)" }}
        >
          <ThemeSwitch />
          <DensitySwitch />
          <FilterMemorySwitch />
        </Space>
      }
      styles={{ content: { padding: token.paddingSM } }}
    >
      <Button
        type="default"
        icon={<SettingOutlined />}
        aria-label={labels.displaySettings}
      />
    </Popover>
  );
}
