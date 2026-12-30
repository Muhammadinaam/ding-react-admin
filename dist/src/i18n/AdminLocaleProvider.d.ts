import { ReactNode } from 'react';
import { AdminLabelKey, AdminLabels } from './labels';
export type AdminLocaleProviderProps = {
    children: ReactNode;
    /** Partial overrides for built-in UI text; missing keys fall back to English. */
    labels?: Partial<AdminLabels>;
};
/**
 * Supplies translated built-in text. `AppThemeProvider` / `AdminApp` render this for you
 * when given `labels`; use it directly only when composing your own providers.
 */
export declare function AdminLocaleProvider({ children, labels }: AdminLocaleProviderProps): import("react/jsx-runtime").JSX.Element;
/** Built-in UI text with `t(key, vars)` for placeholders. Works without a provider (English). */
export declare function useAdminLabels(): {
    labels: {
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
    t: (key: AdminLabelKey, vars?: Record<string, string | number>) => string;
};
/** Text direction from the nearest Ant Design `ConfigProvider`. */
export declare function useIsRtl(): boolean;
//# sourceMappingURL=AdminLocaleProvider.d.ts.map