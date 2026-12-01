const PREFIX = "ding-list-filters:";

export function listFilterStorageKey(pathname: string): string {
  return `${PREFIX}${pathname}`;
}

export function readListFilters(pathname: string): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(listFilterStorageKey(pathname));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
    return parsed as Record<string, unknown>;
  } catch {
    return null;
  }
}

export function writeListFilters(pathname: string, filters: Record<string, unknown>): void {
  try {
    localStorage.setItem(listFilterStorageKey(pathname), JSON.stringify(filters));
  } catch {
    // Private mode or a full quota should not block the list.
  }
}

export function hasFilterValue(value: unknown): boolean {
  if (value == null || value === "") return false;
  if (Array.isArray(value)) return value.length > 0;
  return true;
}

/** Drop empty entries so a cleared control is not stored as a filter. */
export function compactFilters(filters: Record<string, unknown>): Record<string, unknown> {
  const next: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(filters)) {
    if (hasFilterValue(value)) next[key] = value;
  }
  return next;
}
