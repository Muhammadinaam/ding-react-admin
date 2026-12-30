/**
 * Built-in UI text. Override any subset via `AppThemeProvider` / `AdminApp` `labels`
 * (or `AdminLocaleProvider`) to translate the admin shell.
 *
 * Placeholders like `{count}` are replaced by `formatLabel`.
 */
export declare const defaultAdminLabels: {
    brand: string;
    collapsedBrand: string;
    logOut: string;
    openNavigation: string;
    accountMenu: string;
    searchMenu: string;
    searchMenusAcrossApps: string;
    noMenusMatch: string;
    apps: string;
    displaySettings: string;
    themeLight: string;
    themeDark: string;
    themeAuto: string;
    densityComfortable: string;
    densityCompact: string;
    rememberFilters: string;
    rememberMinute: string;
    rememberHour: string;
    rememberAlways: string;
    signIn: string;
    loginDescription: string;
    noAccountPrompt: string;
    username: string;
    password: string;
    logIn: string;
    required: string;
    actions: string;
    edit: string;
    quickEdit: string;
    delete: string;
    new: string;
    newPage: string;
    deleteSelected: string;
    confirmDeleteSelected: string;
    deletedCount: string;
    deletedPartial: string;
    confirmDeleteOne: string;
    deleted: string;
    deleteFailed: string;
    loadFailed: string;
    actionFailed: string;
    selectedOfTotal: string;
    clearSelection: string;
    selectAllMatching: string;
    allSelected: string;
    actionPlaceholder: string;
    go: string;
    clearFilters: string;
    yes: string;
    no: string;
    back: string;
    backTo: string;
    save: string;
    cancel: string;
    ok: string;
    created: string;
    updated: string;
    saveFailed: string;
    couldNotSave: string;
    fixErrorsBelow: string;
    fieldRequired: string;
    previous: string;
    next: string;
    relatedItems: string;
    itemNumber: string;
    addRow: string;
    addItem: string;
    remove: string;
    chooseFile: string;
    chooseImage: string;
    clear: string;
    confirmPassword: string;
    passwordsDoNotMatch: string;
    addRecord: string;
    editRecord: string;
    record: string;
};
export type AdminLabels = typeof defaultAdminLabels;
export type AdminLabelKey = keyof AdminLabels;
/** Replace `{name}` placeholders with values. Unknown placeholders are left as-is. */
export declare function formatLabel(template: string, vars?: Record<string, string | number>): string;
//# sourceMappingURL=labels.d.ts.map