const DATE_ONLY = /^\d{4}-\d{2}-\d{2}$/;

function pad(n: number): string {
  return String(n).padStart(2, "0");
}

/**
 * Show a date as YYYY-MM-DD, or "—" when empty.
 * Accepts a Date (as generated OpenAPI clients return), a date string
 * ("2026-12-13") or a date-time string ("2026-12-13T15:53:06Z").
 * Date-times show the date in the browser's time zone.
 */
export function formatDateValue(value: unknown): string {
  if (value === null || value === undefined || value === "") return "—";
  if (typeof value === "string" && DATE_ONLY.test(value)) return value;
  const date = value instanceof Date ? value : new Date(String(value));
  if (Number.isNaN(date.getTime())) {
    return typeof value === "string" ? value.slice(0, 10) : "—";
  }
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
