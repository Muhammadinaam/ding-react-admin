import { FilterOutlined } from "@ant-design/icons";
import { Segmented, Space, Typography } from "antd";
import { useState } from "react";
import { readFilterMemory, writeFilterMemory, type FilterMemory } from "../crud/utils/listFilterStorage";
import { useAdminLabels } from "../i18n/AdminLocaleProvider";

/** How long lists remember their filters. Saved per browser. */
export function FilterMemorySwitch() {
  const [memory, setMemory] = useState(readFilterMemory);
  const { labels } = useAdminLabels();

  return (
    <Space orientation="vertical" size={4}>
      <Typography.Text type="secondary">
        <FilterOutlined /> {labels.rememberFilters}
      </Typography.Text>
      <Segmented<FilterMemory>
        size="small"
        value={memory}
        options={[
          { label: labels.rememberMinute, value: "minute" },
          { label: labels.rememberHour, value: "hour" },
          { label: labels.rememberAlways, value: "always" },
        ]}
        onChange={(next) => {
          setMemory(next);
          writeFilterMemory(next);
        }}
      />
    </Space>
  );
}
