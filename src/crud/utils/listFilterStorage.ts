const PREFIX = "ding-list-filters:";
const MEMORY_KEY = "ding-react-admin-filter-memory";

/** How long a list keeps its filters after the user leaves it. */
export type FilterMemory = "minute" | "hour" | "always";

const MEMORY_MS = { minute: 60_000, hour: 3_600_000 };

export function readFilterMemory(): FilterMemory {
  try {
    const raw = localStorage.getItem(MEMORY_KEY);
    if (raw === "minute" || raw === "hour" || raw === "always") return raw;
  } catch {
    /* ignore */
  }
  return "minute";
}

export function writeFilterMemory(memory: FilterMemory): void {
  try {
    localStorage.setItem(MEMORY_KEY, memory);
  } catch {
    /* ignore */
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return Boolean(value) && typeof value === "object" && !Array.isArray(value);
}

export function listFilterStorageKey(pathname: string): string {
  return `${PREFIX}${pathname}`;
}

export function readListFilters(pathname: string): Record<string, unknown> | null {
  try {
    const raw = localStorage.getItem(listFilterStorageKey(pathname));
    if (!raw) return null;
    const parsed: unknown = JSON.parse(raw);
    if (!isRecord(parsed)) return null;
    // Entries from before 2.14 are the bare filters, with no time.
    const timed = typeof parsed.savedAt === "number" && isRecord(parsed.filters);
    const savedAt = timed ? (parsed.savedAt as number) : -Infinity;
    const memory = readFilterMemory();
    if (memory !== "always" && Date.now() - savedAt > MEMORY_MS[memory]) {
      localStorage.removeItem(listFilterStorageKey(pathname));
      return null;
    }
    return timed ? (parsed.filters as Record<string, unknown>) : parsed;
  } catch {
    return null;
  }
}

export function writeListFilters(pathname: string, filters: Record<string, unknown>): void {
  try {
    localStorage.setItem(listFilterStorageKey(pathname), JSON.stringify({ savedAt: Date.now(), filters }));
  } catch {
    // Private mode or a full quota should not block the list.
  }
}

/** Start the time again. Called when the user leaves the list. */
export function touchListFilters(pathname: string): void {
  try {
    const stored: unknown = JSON.parse(localStorage.getItem(listFilterStorageKey(pathname)) ?? "null");
    if (isRecord(stored) && isRecord(stored.filters)) writeListFilters(pathname, stored.filters);
  } catch {
    /* ignore */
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
