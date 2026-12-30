/**
 * Built-in UI text. Override any subset via `AppThemeProvider` / `AdminApp` `labels`
 * (or `AdminLocaleProvider`) to translate the admin shell.
 *
 * Placeholders like `{count}` are replaced by `formatLabel`.
 */
export const defaultAdminLabels = {
  // Layout / navigation
  brand: "Admin",
  collapsedBrand: "A",
  logOut: "Log out",
  openNavigation: "Open navigation",
  accountMenu: "Account menu",
  searchMenu: "Search menu…",
  searchMenusAcrossApps: "Search menus across apps…",
  noMenusMatch: "No menus match your search.",
  apps: "Apps",
  displaySettings: "Display and theme settings",
  themeLight: "Light",
  themeDark: "Dark",
  themeAuto: "Auto",
  densityComfortable: "Comfortable",
  densityCompact: "Compact",
  rememberFilters: "Remember filters",
  rememberMinute: "1 minute",
  rememberHour: "1 hour",
  rememberAlways: "Always",

  // Login
  signIn: "Sign in",
  loginDescription: "Use any username and password to continue.",
  noAccountPrompt: "Don't have an account?",
  username: "Username",
  password: "Password",
  logIn: "Log in",
  required: "Required",

  // List
  actions: "Actions",
  edit: "Edit",
  quickEdit: "Quick edit",
  delete: "Delete",
  new: "New",
  newPage: "New page",
  deleteSelected: "Delete selected",
  confirmDeleteSelected: "Delete {count} selected item(s)? This cannot be undone.",
  deletedCount: "Deleted {count} item(s)",
  deletedPartial: "Deleted {done}. {failed} could not be deleted. {detail}",
  confirmDeleteOne: "Delete this item? This cannot be undone.",
  deleted: "Deleted",
  deleteFailed: "Delete failed",
  loadFailed: "Load failed",
  actionFailed: "Action failed",
  selectedOfTotal: "{selected} of {total} selected",
  clearSelection: "Clear selection",
  selectAllMatching: "Select all {total} items matching filter",
  allSelected: "All {total} items selected",
  actionPlaceholder: "Action",
  go: "Go",
  clearFilters: "Clear filters",
  yes: "Yes",
  no: "No",

  // Form
  back: "Back",
  backTo: "Back to {title}",
  save: "Save",
  cancel: "Cancel",
  ok: "OK",
  created: "Created",
  updated: "Updated",
  saveFailed: "Save failed",
  couldNotSave: "Could not save",
  fixErrorsBelow: "Please fix the errors below.",
  fieldRequired: "{field} is required",
  previous: "Previous",
  next: "Next",
  relatedItems: "Related items",
  itemNumber: "Item {number}",
  addRow: "Add row",
  addItem: "Add item",
  remove: "Remove",
  chooseFile: "Choose file",
  chooseImage: "Choose image",
  clear: "Clear",
  confirmPassword: "Confirm password",
  passwordsDoNotMatch: "Passwords do not match",
  addRecord: "Add {title}",
  editRecord: "Edit {title}",
  record: "record",
};

export type AdminLabels = typeof defaultAdminLabels;
export type AdminLabelKey = keyof AdminLabels;

/** Replace `{name}` placeholders with values. Unknown placeholders are left as-is. */
export function formatLabel(
  template: string,
  vars?: Record<string, string | number>,
): string {
  if (!vars) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) =>
    name in vars ? String(vars[name]) : match,
  );
}
