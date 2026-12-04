import { ConfigProvider } from "antd";
import { createContext, useCallback, useContext, useMemo, type ReactNode } from "react";
import {
  defaultAdminLabels,
  formatLabel,
  type AdminLabelKey,
  type AdminLabels,
} from "./labels";

type AdminLocaleContextValue = {
  labels: AdminLabels;
};

const AdminLocaleContext = createContext<AdminLocaleContextValue>({
  labels: defaultAdminLabels,
});

export type AdminLocaleProviderProps = {
  children: ReactNode;
  /** Partial overrides for built-in UI text; missing keys fall back to English. */
  labels?: Partial<AdminLabels>;
};

/**
 * Supplies translated built-in text. `AppThemeProvider` / `AdminApp` render this for you
 * when given `labels`; use it directly only when composing your own providers.
 */
export function AdminLocaleProvider({ children, labels }: AdminLocaleProviderProps) {
  // Keyed by content, not identity: an inline `labels={{...}}` must not give new labels on
  // every render, because list/form loaders depend on them and would refetch.
  const labelsKey = labels ? JSON.stringify(labels) : "";
  const value = useMemo(
    () => ({ labels: { ...defaultAdminLabels, ...(labelsKey ? JSON.parse(labelsKey) : {}) } }),
    [labelsKey],
  );
  return <AdminLocaleContext.Provider value={value}>{children}</AdminLocaleContext.Provider>;
}

/** Built-in UI text with `t(key, vars)` for placeholders. Works without a provider (English). */
export function useAdminLabels() {
  const { labels } = useContext(AdminLocaleContext);
  const t = useCallback(
    (key: AdminLabelKey, vars?: Record<string, string | number>) =>
      formatLabel(labels[key], vars),
    [labels],
  );
  return { labels, t };
}

/** Text direction from the nearest Ant Design `ConfigProvider`. */
export function useIsRtl(): boolean {
  const { direction } = useContext(ConfigProvider.ConfigContext);
  return direction === "rtl";
}
