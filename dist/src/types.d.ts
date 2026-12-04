import { ConfigProviderProps, MenuProps } from 'antd';
import { AdminLabels } from './i18n/labels';
import { ReactElement, ReactNode } from 'react';
export type ThemeMode = "light" | "dark" | "system";
export type ThemeDensity = "comfortable" | "compact";
/**
 * Sidebar / app-hub navigation row. Maps to Ant Design `Menu` items.
 *
 * - **`children`** — nested submenu. The menu key is `${path}__submenu` so it does not collide with a child that reuses `path`.
 * - **`label`** — string or any React node (badges, extra markup).
 * - **`Icon`** — optional; omit on group-only rows if you prefer text-only labels.
 */
export type NavItem = {
    /** Menu item key and `navigate()` target for leaf items (pathname). Parents use this as submenu key. */
    path: string;
    label: ReactNode;
    Icon?: React.ComponentType;
    /** Hide this item when the user lacks this permission string. */
    permission?: string;
    children?: NavItem[];
};
/** Credentials passed from login forms to `AuthAdapter.login` and `useAuth().login`. */
export type LoginCredentials = {
    username: string;
    password: string;
    [key: string]: unknown;
};
/** Pluggable login/logout/token backend (e.g. sessionStorage, your REST API). */
export type AuthAdapter = {
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => void;
    /** Synchronous read of session (e.g. token). Used after mount and after login/logout. */
    getToken: () => string | null;
    /**
     * Label for the account menu in `AdminLayout` (top-right button).
     * Return `null` when no user is loaded. Defaults to `"User"` when omitted.
     */
    getUserLabel?: () => string | null;
};
/** How a route participates in auth when using `AdminApp` / `createAdminRouter`. */
export type RouteAccess = 
/** Inside `AdminLayout`; requires a session. Default. */
"protected"
/** Top-level; no session required (signup, forgot-password, etc.). */
 | "public"
/** Top-level; only for guests (`GuestOnly`). Use for login. */
 | "guest";
export type AuthRedirects = {
    /** Where unauthenticated users are sent. Required with protected routes unless a guest route is declared. */
    unauthenticated?: string;
    /** After login and when visiting guest routes while authenticated. Required with guest routes unless a protected route is declared. */
    afterLogin?: string;
};
export type AppThemeProviderProps = {
    children: ReactNode;
    /** localStorage key for theme mode. Default `ding-react-admin-theme-mode`. */
    modeStorageKey?: string;
    /** localStorage key for density. Default `ding-react-admin-theme-density`. */
    densityStorageKey?: string;
    /** Text direction for Ant Design and the shell. Default `ltr`. */
    direction?: "ltr" | "rtl";
    /** Ant Design locale (e.g. `arEG` from `antd/locale/ar_EG`) for built-in component text. */
    locale?: ConfigProviderProps["locale"];
    /** Overrides for this package's built-in text; missing keys stay English. */
    labels?: Partial<AdminLabels>;
};
export type NavMenuItemDivider = "none" | "full" | "inset";
export type AdminLayoutProps = {
    navItems: NavItem[];
    /** Shown in sider header when expanded; drawer title on mobile. */
    brand?: ReactNode;
    /** Shown in sider header when collapsed. */
    collapsedBrand?: ReactNode;
    /** Optional drawer title override (defaults to `brand`). */
    mobileDrawerTitle?: ReactNode;
    headerExtras?: ReactNode;
    /** Full menu items for the account dropdown. If omitted, a default “Log out” item is used. */
    userMenuItems?: MenuProps["items"];
    onUserMenuClick?: MenuProps["onClick"];
    /** Where to send the user after logout. Default `/login`. */
    loginPath?: string;
    /** localStorage key for sider collapsed state. Default `ding-react-admin-sider-collapsed`. */
    siderCollapsedStorageKey?: string;
    /**
     * Sidebar menu search. Enabled by default; pass `false` to hide.
     * Use an object to customize the placeholder.
     */
    navSearch?: boolean | {
        placeholder?: string;
    };
    /**
     * Sidebar menu presentation.
     */
    navMenu?: {
        /**
         * Wrap long labels onto multiple lines instead of truncating with ellipsis.
         * Default **`true`**. Pass **`false`** for ellipsis + Ant Design hover tooltip.
         */
        wrapLabels?: boolean;
        /**
         * Divider between sibling rows at each submenu level.
         * Default **`"inset"`**.
         */
        itemDivider?: NavMenuItemDivider;
    };
    /**
     * Hide the sidebar and mobile nav drawer (e.g. on an Odoo-style app hub home).
     * Default **`false`**.
     */
    hideSider?: boolean;
};
export type { AuthPageLayoutProps } from './layouts/AuthPageLayout';
export type { AppHubProps } from './components/AppHub';
export type { AppLauncherButtonProps } from './components/AppLauncherButton';
export type { AuthAlternateLinkProps } from './components/AuthAlternateLink';
export type LoginPageProps = {
    title?: ReactNode;
    description?: ReactNode;
    /** @deprecated Use `brand` — shown above the card, not in the card header. */
    logo?: ReactNode;
    /** Brand mark centered above the card. */
    brand?: ReactNode;
    /** Extra form items rendered before the submit button. */
    extraFields?: ReactNode;
    showThemeToolbar?: boolean;
    /** Navigate here after successful login. Default `/`. */
    afterLoginPath?: string;
    /** Row below the card linking to registration (or another auth flow). */
    alternateAuth?: {
        prompt?: string;
        linkText: string;
        to: string;
    };
    /** Custom footer below the card; overrides `alternateAuth` when set. */
    footer?: ReactNode;
};
type AdminRouteChildBase = {
    element: ReactElement;
    /** Default `protected`. See [docs/routing.md](../docs/routing.md). */
    access?: RouteAccess;
};
/** Route list for `AdminApp` / `createAdminRouter`. */
export type AdminRouteChild = (AdminRouteChildBase & {
    index: true;
    path?: undefined;
}) | (AdminRouteChildBase & {
    path: string;
    index?: undefined;
});
export type CreateAdminRouterOptions = {
    navItems: NavItem[];
    /** App routes; split by `access` into guest, public, and protected segments. */
    children: AdminRouteChild[];
    layoutProps?: Partial<AdminLayoutProps>;
    redirects?: AuthRedirects;
};
export type AdminAppProps = {
    navItems: NavItem[];
    routes: AdminRouteChild[];
    /** Override login / post-login redirect paths when they cannot be inferred from routes. */
    authRedirects?: AuthRedirects;
    layoutProps?: Partial<AdminLayoutProps>;
    theme?: Partial<Pick<AppThemeProviderProps, "modeStorageKey" | "densityStorageKey">>;
    /** Text direction. Default `ltr`. */
    direction?: AppThemeProviderProps["direction"];
    /** Ant Design locale for built-in component text. */
    locale?: AppThemeProviderProps["locale"];
    /** Overrides for this package's built-in text. */
    labels?: AppThemeProviderProps["labels"];
};
//# sourceMappingURL=types.d.ts.map