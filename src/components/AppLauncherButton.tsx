import { AppstoreOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useNavigate } from "react-router-dom";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

export type AppLauncherButtonProps = {
  hubPath?: string;
  label?: string;
  onClick?: () => void;
};

export function AppLauncherButton({
  hubPath = "/",
  label,
  onClick,
}: AppLauncherButtonProps) {
  const navigate = useNavigate();
  const { labels } = useAdminLabels();

  return (
    <Button
      type="text"
      icon={<AppstoreOutlined />}
      onClick={() => {
        if (onClick) {
          onClick();
          return;
        }
        navigate(hubPath);
      }}
    >
      {label ?? labels.apps}
    </Button>
  );
}
