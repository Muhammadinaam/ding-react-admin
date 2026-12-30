import { Children as e, createContext as t, createElement as n, forwardRef as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Link as f, Navigate as p, Outlet as m, RouterProvider as h, createBrowserRouter as g, useLocation as _, useNavigate as v, useParams as y, useSearchParams as b } from "react-router-dom";
import { Alert as x, App as S, Avatar as C, Breadcrumb as w, Button as T, Card as E, Col as D, ConfigProvider as O, DatePicker as k, Drawer as A, Dropdown as ee, Flex as j, Form as M, Grid as N, Image as P, Input as F, InputNumber as I, Layout as L, List as R, Menu as z, Modal as B, Pagination as te, Popover as ne, Row as re, Segmented as ie, Select as V, Space as H, Spin as U, Steps as ae, Switch as oe, Table as se, Tabs as ce, TimePicker as le, Tooltip as W, Typography as G, theme as K } from "antd";
import { Fragment as q, jsx as J, jsxs as Y } from "react/jsx-runtime";
import { AppstoreOutlined as ue, ArrowLeftOutlined as de, ArrowRightOutlined as fe, CaretDownOutlined as pe, CaretUpOutlined as me, ColumnHeightOutlined as he, DeleteOutlined as ge, DesktopOutlined as _e, EditOutlined as ve, FilterOutlined as ye, LayoutOutlined as be, LogoutOutlined as xe, MenuOutlined as Se, MoonOutlined as Ce, PaperClipOutlined as we, PlusOutlined as Te, SearchOutlined as X, SettingOutlined as Ee, SunOutlined as De, UploadOutlined as Oe, UserOutlined as ke } from "@ant-design/icons";
import { Controller as Ae, FormProvider as je, useFieldArray as Me, useForm as Ne, useFormContext as Pe, useFormState as Fe, useWatch as Ie } from "react-hook-form";
import Le from "dayjs";
import './index.css';//#region \0rolldown/runtime.js
var Re = Object.create, ze = Object.defineProperty, Be = Object.getOwnPropertyDescriptor, Ve = Object.getOwnPropertyNames, He = Object.getPrototypeOf, Ue = Object.prototype.hasOwnProperty, We = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), Ge = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Ve(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Ue.call(e, s) && s !== n && ze(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Be(t, s)) || r.enumerable
	});
	return e;
}, Ke = (e, t, n) => (n = e == null ? {} : Re(He(e)), Ge(t || !e || !e.__esModule ? ze(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), qe = {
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
	signIn: "Sign in",
	loginDescription: "Use any username and password to continue.",
	noAccountPrompt: "Don't have an account?",
	username: "Username",
	password: "Password",
	logIn: "Log in",
	required: "Required",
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
	record: "record"
};
function Je(e, t) {
	return t ? e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e) : e;
}
//#endregion
//#region src/i18n/AdminLocaleProvider.tsx
var Ye = t({ labels: qe });
function Xe({ children: e, labels: t }) {
	let n = t ? JSON.stringify(t) : "", r = l(() => ({ labels: {
		...qe,
		...n ? JSON.parse(n) : {}
	} }), [n]);
	return /* @__PURE__ */ J(Ye.Provider, {
		value: r,
		children: e
	});
}
function Z() {
	let { labels: e } = o(Ye);
	return {
		labels: e,
		t: a((t, n) => Je(e[t], n), [e])
	};
}
function Ze() {
	let { direction: e } = o(O.ConfigContext);
	return e === "rtl";
}
//#endregion
//#region src/context/AppThemeProvider.tsx
var Qe = t(null);
function $e(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "light" || t === "dark" || t === "system") return t;
	} catch {}
	return "system";
}
function et() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function tt(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "comfortable" || t === "compact") return t;
	} catch {}
	return "compact";
}
var nt = "ding-react-admin-theme-mode", rt = "ding-react-admin-theme-density";
function it({ children: e, modeStorageKey: t = nt, densityStorageKey: n = rt, direction: r, locale: i, labels: a }) {
	let [o, c] = d(() => $e(t)), [u, f] = d(() => tt(n)), [p, m] = d(et);
	s(() => {
		if (o !== "system") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = () => m(e.matches);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [o]);
	let h = (e) => {
		c(e);
		try {
			localStorage.setItem(t, e);
		} catch {}
	}, g = (e) => {
		f(e);
		try {
			localStorage.setItem(n, e);
		} catch {}
	}, _ = o === "system" ? p ? "dark" : "light" : o, v = l(() => {
		let e = _ === "dark" ? K.darkAlgorithm : K.defaultAlgorithm;
		return { algorithm: u === "compact" ? [e, K.compactAlgorithm] : e };
	}, [_, u]), y = l(() => ({
		mode: o,
		setMode: h,
		resolved: _,
		density: u,
		setDensity: g
	}), [
		o,
		_,
		u,
		h,
		g
	]);
	return /* @__PURE__ */ J(Qe.Provider, {
		value: y,
		children: /* @__PURE__ */ J(O, {
			theme: v,
			direction: r,
			locale: i,
			children: /* @__PURE__ */ J(Xe, {
				labels: a,
				children: e
			})
		})
	});
}
function at() {
	let e = o(Qe);
	if (!e) throw Error("useThemeMode must be used within AppThemeProvider");
	return e;
}
//#endregion
//#region src/components/DensitySwitch.tsx
function ot() {
	let { density: e, setDensity: t } = at(), { labels: n } = Z();
	return /* @__PURE__ */ J(ie, {
		size: "small",
		value: e,
		options: [{
			label: n.densityComfortable,
			value: "comfortable",
			icon: /* @__PURE__ */ J(be, {})
		}, {
			label: n.densityCompact,
			value: "compact",
			icon: /* @__PURE__ */ J(he, {})
		}],
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/crud/utils/listFilterStorage.ts
var st = "ding-list-filters:", ct = "ding-react-admin-filter-memory", lt = {
	minute: 6e4,
	hour: 36e5
};
function ut() {
	try {
		let e = localStorage.getItem(ct);
		if (e === "minute" || e === "hour" || e === "always") return e;
	} catch {}
	return "minute";
}
function dt(e) {
	try {
		localStorage.setItem(ct, e);
	} catch {}
}
function ft(e) {
	return !!e && typeof e == "object" && !Array.isArray(e);
}
function pt(e) {
	return `${st}${e}`;
}
function mt(e) {
	try {
		let t = localStorage.getItem(pt(e));
		if (!t) return null;
		let n = JSON.parse(t);
		if (!ft(n)) return null;
		let r = typeof n.savedAt == "number" && ft(n.filters), i = r ? n.savedAt : -Infinity, a = ut();
		return a !== "always" && Date.now() - i > lt[a] ? (localStorage.removeItem(pt(e)), null) : r ? n.filters : n;
	} catch {
		return null;
	}
}
function ht(e, t) {
	try {
		localStorage.setItem(pt(e), JSON.stringify({
			savedAt: Date.now(),
			filters: t
		}));
	} catch {}
}
function gt(e) {
	try {
		let t = JSON.parse(localStorage.getItem(pt(e)) ?? "null");
		ft(t) && ft(t.filters) && ht(e, t.filters);
	} catch {}
}
function _t(e) {
	return e == null || e === "" ? !1 : Array.isArray(e) ? e.length > 0 : !0;
}
function vt(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) _t(r) && (t[n] = r);
	return t;
}
//#endregion
//#region src/components/FilterMemorySwitch.tsx
function yt() {
	let [e, t] = d(ut), { labels: n } = Z();
	return /* @__PURE__ */ Y(H, {
		orientation: "vertical",
		size: 4,
		children: [/* @__PURE__ */ Y(G.Text, {
			type: "secondary",
			children: [
				/* @__PURE__ */ J(ye, {}),
				" ",
				n.rememberFilters
			]
		}), /* @__PURE__ */ J(ie, {
			size: "small",
			value: e,
			options: [
				{
					label: n.rememberMinute,
					value: "minute"
				},
				{
					label: n.rememberHour,
					value: "hour"
				},
				{
					label: n.rememberAlways,
					value: "always"
				}
			],
			onChange: (e) => {
				t(e), dt(e);
			}
		})]
	});
}
//#endregion
//#region src/components/ThemeSwitch.tsx
function bt() {
	let { mode: e, setMode: t } = at(), { labels: n } = Z();
	return /* @__PURE__ */ J(ie, {
		size: "small",
		value: e,
		options: [
			{
				label: n.themeLight,
				value: "light",
				icon: /* @__PURE__ */ J(De, {})
			},
			{
				label: n.themeDark,
				value: "dark",
				icon: /* @__PURE__ */ J(Ce, {})
			},
			{
				label: n.themeAuto,
				value: "system",
				icon: /* @__PURE__ */ J(_e, {})
			}
		],
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/components/ThemeToolbar.tsx
function xt() {
	let { token: e } = K.useToken(), { labels: t } = Z();
	return /* @__PURE__ */ J(ne, {
		placement: N.useBreakpoint().lg ? "bottomRight" : "bottom",
		trigger: "click",
		content: /* @__PURE__ */ Y(H, {
			orientation: "vertical",
			size: "middle",
			style: {
				minWidth: 240,
				maxWidth: "min(92vw, 320px)"
			},
			children: [
				/* @__PURE__ */ J(bt, {}),
				/* @__PURE__ */ J(ot, {}),
				/* @__PURE__ */ J(yt, {})
			]
		}),
		styles: { content: { padding: e.paddingSM } },
		children: /* @__PURE__ */ J(T, {
			type: "default",
			icon: /* @__PURE__ */ J(Ee, {}),
			"aria-label": t.displaySettings
		})
	});
}
//#endregion
//#region src/components/NavMenuSearch.tsx
function St({ value: e, onChange: t, placeholder: n, variant: r = "on-dark" }) {
	let { token: i } = K.useToken(), { labels: a } = Z(), o = n ?? a.searchMenu, s = r === "on-dark";
	return /* @__PURE__ */ J("div", {
		style: {
			flexShrink: 0,
			paddingInline: i.paddingSM,
			paddingBlock: i.paddingXS
		},
		children: /* @__PURE__ */ J(O, {
			theme: s ? { token: { colorTextPlaceholder: "rgba(255, 255, 255, 0.45)" } } : void 0,
			children: /* @__PURE__ */ J(F, {
				allowClear: !0,
				size: "small",
				value: e,
				onChange: (e) => {
					t(e.target.value);
				},
				placeholder: o,
				prefix: /* @__PURE__ */ J(X, { style: { color: s ? "rgba(255, 255, 255, 0.45)" : i.colorTextDescription } }),
				"aria-label": o,
				styles: {
					input: s ? { color: "rgba(255, 255, 255, 0.88)" } : void 0,
					clear: s ? { color: "rgba(255, 255, 255, 0.45)" } : void 0
				},
				style: {
					background: s ? "rgba(255, 255, 255, 0.08)" : i.colorFillTertiary,
					borderColor: "transparent",
					boxShadow: "none"
				}
			})
		})
	});
}
//#endregion
//#region src/components/ScrollableArea.tsx
var Ct = r(function({ children: e, className: t, style: n, variant: r = "default" }, i) {
	let { token: a } = K.useToken(), o = r === "on-dark" ? "rgba(255, 255, 255, 0.22)" : a.colorTextQuaternary, s = r === "on-dark" ? "rgba(255, 255, 255, 0.38)" : a.colorTextTertiary;
	return /* @__PURE__ */ J("div", {
		ref: i,
		className: ["ding-admin-scroll", t].filter(Boolean).join(" "),
		style: {
			overflow: "auto",
			...n,
			"--ding-scroll-thumb": o,
			"--ding-scroll-thumb-hover": s
		},
		children: e
	});
}), wt = t(null), Tt = "User";
function Et(e) {
	return e.getUserLabel?.() ?? Tt;
}
function Dt({ children: e, adapter: t }) {
	let [n, r] = d(() => t.getToken()), [i, o] = d(() => Et(t)), s = a(async (e) => {
		await t.login(e), r(t.getToken()), o(Et(t));
	}, [t]), c = a(() => {
		t.logout(), r(t.getToken()), o(Et(t));
	}, [t]), u = l(() => ({
		isAuthenticated: !!n,
		userLabel: i,
		login: s,
		logout: c
	}), [
		n,
		i,
		s,
		c
	]);
	return /* @__PURE__ */ J(wt.Provider, {
		value: u,
		children: e
	});
}
function Ot() {
	let e = o(wt);
	if (!e) throw Error("useAuth must be used within AuthProvider");
	return e;
}
var kt = "ding-react-admin-auth";
function At(e = kt) {
	return {
		async login({ username: t, password: n }) {
			if (!t.trim() || !n) throw Error("Invalid credentials");
			sessionStorage.setItem(e, "1");
		},
		logout() {
			sessionStorage.removeItem(e);
		},
		getToken() {
			return sessionStorage.getItem(e);
		}
	};
}
//#endregion
//#region src/context/PermissionsProvider.tsx
var jt = t(null);
function Mt({ children: e, can: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ J(jt.Provider, {
		value: n,
		children: e
	});
}
function Nt() {
	let e = o(jt);
	if (!e) throw Error("usePermissions must be used within PermissionsProvider");
	return e;
}
function Pt(e) {
	return (t) => e()?.includes(t) ?? !1;
}
function Ft(e) {
	let t = Nt();
	return a(() => t(e), [t, e]);
}
//#endregion
//#region src/layouts/navFilter.ts
function It(e) {
	let { label: t } = e;
	return typeof t == "string" ? t : typeof t == "number" ? String(t) : "";
}
function Lt(e, t) {
	let n = t.trim().toLowerCase();
	if (!n) return e;
	function r(e) {
		let t = [];
		for (let i of e) {
			let e = It(i).toLowerCase().includes(n);
			if (i.children?.length) {
				let n = r(i.children);
				e ? t.push(i) : n.length > 0 && t.push({
					...i,
					children: n
				});
			} else e && t.push(i);
		}
		return t;
	}
	return r(e);
}
function Rt(e, t) {
	let n = t?.group, r = [];
	function i(e) {
		for (let t of e) t.children?.length ? i(t.children) : r.push({
			path: t.path,
			label: t.label,
			Icon: t.Icon,
			group: n
		});
	}
	return i(e), r;
}
function zt(e, t) {
	let n = t.trim().toLowerCase();
	return n ? e.filter((e) => {
		let t = It(e).toLowerCase(), r = (e.group ?? "").toLowerCase();
		return t.includes(n) || r.includes(n);
	}) : [];
}
function Bt(e) {
	return `${e}__submenu`;
}
function Vt(e) {
	let t = [];
	function n(e) {
		for (let r of e) r.children?.length && (t.push(Bt(r.path)), n(r.children));
	}
	return n(e), t;
}
//#endregion
//#region src/components/NavMenuLabel.tsx
function Ht({ label: e, title: t }) {
	let n = Ze();
	return t ? /* @__PURE__ */ J(W, {
		title: t,
		placement: n ? "left" : "right",
		mouseEnterDelay: 0,
		destroyOnHidden: !0,
		children: /* @__PURE__ */ J("span", {
			className: "ding-admin-menu-label",
			children: e
		})
	}) : /* @__PURE__ */ J("span", {
		className: "ding-admin-menu-label",
		children: e
	});
}
//#endregion
//#region src/layouts/navMenuItems.tsx
function Ut(e, t) {
	let n = t?.showLabelTooltip !== !1, r = t?.wrapLabels === !0, i = t?.collapsed === !0;
	return e.map((e) => {
		let a = e.Icon, o = a ? /* @__PURE__ */ J(a, {}) : void 0, s = It(e), c = s && n ? /* @__PURE__ */ J(Ht, {
			label: e.label,
			title: s
		}) : r ? /* @__PURE__ */ J(Ht, {
			label: e.label,
			title: ""
		}) : e.label, l = i && s ? { title: s } : {};
		return e.children?.length ? {
			key: Bt(e.path),
			icon: o,
			label: c,
			...l,
			children: Ut(e.children, t)
		} : {
			key: e.path,
			icon: o,
			label: c,
			...l
		};
	});
}
//#endregion
//#region src/permissions/resourcePermissions.ts
function Wt(e, t, n) {
	if (!t) return !0;
	let r = t[n];
	return n === "read" && !r && (r = t.list), r ? e(r) : !1;
}
function Gt(e, t) {
	return e.map((e) => {
		if (e.children?.length) {
			let n = Gt(e.children, t);
			return n.length === 0 ? null : {
				...e,
				children: n
			};
		}
		return e.permission && !t(e.permission) ? null : e;
	}).filter((e) => e !== null);
}
//#endregion
//#region src/layouts/AdminLayout.tsx
var Kt = "#001529", qt = "ding-react-admin-sider-collapsed";
function Jt(e) {
	try {
		return localStorage.getItem(e) === "1";
	} catch {
		return !1;
	}
}
function Yt() {
	return N.useBreakpoint().lg !== !0;
}
function Xt(e) {
	let t = /* @__PURE__ */ new Set();
	function n(e) {
		for (let r of e) r.children?.length ? n(r.children) : t.add(r.path);
	}
	return n(e), t;
}
function Zt(e, t) {
	function n(e) {
		for (let r of e) if (r.children?.length) {
			let e = n(r.children);
			if (e !== null) return [Bt(r.path), ...e];
		} else if (r.path === t) return [];
		return null;
	}
	return n(e) ?? [];
}
function Qt({ wrapLabels: e, itemDivider: t = "none" }) {
	let n = ["ding-admin-nav-menu"];
	return e && n.push("ding-admin-nav-menu--wrap-labels"), t === "full" ? n.push("ding-admin-nav-menu--item-divider-full") : t === "inset" && n.push("ding-admin-nav-menu--item-divider-inset"), n.join(" ");
}
function $t({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, navQuery: o, onNavQueryChange: s, showNavSearch: c, navSearchPlaceholder: l, scrollVariant: u, searchVariant: d, wrapLabels: f, itemDivider: p }) {
	return /* @__PURE__ */ Y(q, { children: [c && !n ? /* @__PURE__ */ J(St, {
		value: o,
		onChange: s,
		placeholder: l,
		variant: d
	}) : null, /* @__PURE__ */ J(Ct, {
		variant: u,
		style: {
			flex: 1,
			minHeight: 0,
			overflowY: "auto",
			overflowX: "hidden"
		},
		children: /* @__PURE__ */ J(en, {
			menuItems: e,
			selectedKeys: t,
			inlineCollapsed: n,
			openKeys: r,
			onOpenChange: i,
			onNavigate: a,
			wrapLabels: f,
			itemDivider: p
		})
	})] });
}
function en({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, wrapLabels: o, itemDivider: s }) {
	let c = Ze();
	return /* @__PURE__ */ J(z, {
		className: Qt({
			wrapLabels: o,
			itemDivider: s
		}),
		mode: "inline",
		theme: "dark",
		inlineCollapsed: n,
		selectedKeys: t,
		tooltip: {
			placement: c ? "left" : "right",
			mouseEnterDelay: 0
		},
		...!n && r !== void 0 && i ? {
			openKeys: r,
			onOpenChange: i
		} : {},
		items: e,
		onClick: ({ key: e }) => a(e),
		style: {
			background: "transparent",
			borderInlineEnd: "none"
		}
	});
}
function tn({ navItems: e, brand: t, collapsedBrand: n, mobileDrawerTitle: r, headerExtras: i, userMenuItems: o, onUserMenuClick: c, loginPath: f = "/login", siderCollapsedStorageKey: p = qt, navSearch: h = !0, navMenu: g, hideSider: y = !1 }) {
	let b = v(), x = _(), { labels: S } = Z(), w = Ze(), E = t ?? S.brand, D = n ?? S.collapsedBrand, { resolved: O } = at(), k = O === "dark", { logout: j, userLabel: M } = Ot(), N = Nt(), [P, F] = d(() => Jt(p)), [I, R] = d(!1), z = Yt(), { token: B } = K.useToken(), te = u(null), [ne, re] = d(""), ie = h !== !1, V = typeof h == "object" ? h.placeholder : void 0, H = g?.wrapLabels !== !1, U = g?.itemDivider ?? "inset", ae = r ?? E, oe = () => {
		j(), b(f, { replace: !0 });
	}, se = a((e) => {
		F(e);
		try {
			localStorage.setItem(p, e ? "1" : "0");
		} catch {}
	}, [p]);
	s(() => {
		z || R(!1);
	}, [z]), s(() => {
		R(!1);
	}, [x.pathname]), s(() => {
		te.current?.scrollTo({
			top: 0,
			left: 0
		});
	}, [x.pathname]), s(() => {
		P && re("");
	}, [P]);
	let ce = l(() => Gt(e, N), [e, N]), le = ne.trim(), W = le.length > 0, q = l(() => W ? Lt(ce, le) : ce, [
		ce,
		le,
		W
	]), ue = l(() => Xt(q), [q]), de = l(() => Ut(q, {
		showLabelTooltip: !P && !H,
		wrapLabels: H && !P,
		collapsed: P
	}), [
		q,
		P,
		H
	]), fe = l(() => Vt(q), [q]), pe = l(() => Zt(ce, x.pathname), [ce, x.pathname]), [me, he] = d(() => Zt(ce, x.pathname));
	s(() => {
		he((e) => [...new Set([...e, ...pe])]);
	}, [pe]);
	let ge = a((e) => {
		he(e);
	}, []), _e = W ? fe : me, ve = a((e) => {
		re(e);
	}, []), ye = l(() => [{
		key: "logout",
		icon: /* @__PURE__ */ J(xe, {}),
		label: S.logOut,
		danger: !0
	}], [S]), be = o ?? ye, Ce = (e) => {
		if (c) {
			c(e);
			return;
		}
		e.key === "logout" && oe();
	}, we = k ? B.colorBgContainer : Kt, Te = k ? "default" : "on-dark", X = k ? "app" : "on-dark", Ee = [x.pathname], De = (e) => {
		ue.has(e) && (b(e), z && R(!1));
	};
	return /* @__PURE__ */ Y(L, {
		style: {
			height: "100vh",
			width: "100%",
			overflow: "hidden",
			background: B.colorBgLayout
		},
		children: [
			!y && !z && /* @__PURE__ */ J(L.Sider, {
				collapsible: !0,
				collapsed: P,
				onCollapse: se,
				collapsedWidth: 64,
				style: {
					background: we,
					height: "100vh",
					overflow: "hidden",
					borderInlineEnd: k ? `1px solid ${B.colorSplit}` : void 0
				},
				children: /* @__PURE__ */ Y("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						height: "100%",
						overflow: "hidden"
					},
					children: [/* @__PURE__ */ J("div", {
						style: {
							height: 64,
							flexShrink: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontWeight: 600
						},
						children: /* @__PURE__ */ J(G.Text, {
							strong: !0,
							style: { color: B.colorTextLightSolid },
							children: P ? D : E
						})
					}), /* @__PURE__ */ J($t, {
						menuItems: de,
						selectedKeys: Ee,
						inlineCollapsed: P,
						openKeys: _e,
						onOpenChange: ge,
						onNavigate: De,
						navQuery: ne,
						onNavQueryChange: ve,
						showNavSearch: ie,
						navSearchPlaceholder: V,
						scrollVariant: Te,
						searchVariant: X,
						wrapLabels: H,
						itemDivider: U
					})]
				})
			}),
			!y && z && /* @__PURE__ */ J(A, {
				title: /* @__PURE__ */ J(G.Text, {
					strong: !0,
					style: { color: B.colorTextLightSolid },
					children: ae
				}),
				placement: w ? "right" : "left",
				size: 280,
				onClose: () => R(!1),
				open: I,
				styles: {
					header: {
						background: we,
						borderBottom: `1px solid ${B.colorSplit}`
					},
					body: {
						padding: 0,
						background: we
					}
				},
				destroyOnHidden: !0,
				children: /* @__PURE__ */ J("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						height: "100%",
						overflow: "hidden"
					},
					children: /* @__PURE__ */ J($t, {
						menuItems: de,
						selectedKeys: Ee,
						inlineCollapsed: !1,
						openKeys: _e,
						onOpenChange: ge,
						onNavigate: De,
						navQuery: ne,
						onNavQueryChange: ve,
						showNavSearch: ie,
						navSearchPlaceholder: V,
						scrollVariant: Te,
						searchVariant: X,
						wrapLabels: H,
						itemDivider: U
					})
				})
			}),
			/* @__PURE__ */ Y(L, {
				style: {
					minWidth: 0,
					flex: 1,
					height: "100vh",
					overflow: "hidden",
					display: "flex",
					flexDirection: "column"
				},
				children: [/* @__PURE__ */ Y(L.Header, {
					style: {
						background: B.colorBgContainer,
						paddingInline: B.paddingLG,
						display: "flex",
						alignItems: "center",
						gap: B.marginSM,
						lineHeight: "normal",
						flexShrink: 0
					},
					children: [
						!y && z && /* @__PURE__ */ J(T, {
							type: "text",
							icon: /* @__PURE__ */ J(Se, {}),
							onClick: () => R(!0),
							"aria-label": S.openNavigation
						}),
						/* @__PURE__ */ J("div", { style: {
							flex: 1,
							minWidth: 0
						} }),
						i,
						/* @__PURE__ */ J(xt, {}),
						/* @__PURE__ */ J(ee, {
							menu: {
								items: be,
								onClick: Ce
							},
							trigger: ["click"],
							children: /* @__PURE__ */ Y(T, {
								type: "text",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: B.marginXS,
									maxWidth: z ? 44 : void 0,
									paddingInline: z ? B.paddingXS : void 0
								},
								"aria-label": S.accountMenu,
								children: [/* @__PURE__ */ J(C, {
									size: "small",
									icon: /* @__PURE__ */ J(ke, {})
								}), !z && /* @__PURE__ */ J(G.Text, {
									type: "secondary",
									ellipsis: !0,
									style: { maxWidth: 160 },
									children: M
								})]
							})
						})
					]
				}), /* @__PURE__ */ J(L.Content, {
					style: {
						minWidth: 0,
						flex: 1,
						minHeight: 0,
						display: "flex",
						flexDirection: "column"
					},
					children: /* @__PURE__ */ J(Ct, {
						ref: te,
						style: {
							margin: z ? B.marginSM : B.marginLG,
							flex: 1,
							minHeight: 0,
							overflow: "auto"
						},
						children: /* @__PURE__ */ J(m, {})
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/router/guards.tsx
function nn({ when: e, redirect: t, children: n }) {
	return e ? n : /* @__PURE__ */ J(p, {
		to: t,
		replace: !0
	});
}
function rn({ children: e, redirectTo: t = "/login" }) {
	let { isAuthenticated: n } = Ot();
	return /* @__PURE__ */ J(nn, {
		when: n,
		redirect: t,
		children: e
	});
}
function an({ children: e, redirectTo: t = "/" }) {
	let { isAuthenticated: n } = Ot();
	return /* @__PURE__ */ J(nn, {
		when: !n,
		redirect: t,
		children: e
	});
}
function on({ permission: e, redirect: t, children: n }) {
	return /* @__PURE__ */ J(nn, {
		when: Nt()(e),
		redirect: t,
		children: n
	});
}
//#endregion
//#region src/router/routeAccess.ts
function sn(e) {
	return e.access ?? "protected";
}
function cn(e) {
	let t = [], n = [], r = [];
	for (let i of e) {
		let e = sn(i);
		e === "guest" ? t.push(i) : e === "public" ? n.push(i) : r.push(i);
	}
	return {
		guest: t,
		public: n,
		protected: r
	};
}
function ln(e) {
	return e.replace(/^\/+/, "");
}
function un(e) {
	return `/${ln(e)}`;
}
function dn(e, t) {
	let { guest: n, protected: r } = cn(e), i = n.find((e) => "path" in e && e.path), a = r.find((e) => "index" in e && e.index), o = r.find((e) => "path" in e && e.path), s = t?.unauthenticated;
	!s && i && "path" in i && i.path && (s = un(i.path));
	let c = t?.afterLogin;
	if (c || (a ? c = "/" : o && "path" in o && o.path && (c = un(o.path))), r.length > 0 && !s) throw Error("createAdminRouter: protected routes require redirects.unauthenticated or a guest route (access: \"guest\").");
	if (n.length > 0 && !c) throw Error("createAdminRouter: guest routes require redirects.afterLogin or a protected route (index or path).");
	return {
		loginPath: s ?? "/",
		homePath: c ?? "/"
	};
}
function fn(e) {
	return "index" in e && e.index ? {
		index: !0,
		element: e.element
	} : {
		path: e.path,
		element: e.element
	};
}
//#endregion
//#region src/router/createAdminRouter.tsx
function pn({ navItems: e, children: t, layoutProps: n, redirects: r }) {
	let { loginPath: i, homePath: a } = dn(t, r), { guest: o, public: s, protected: c } = cn(t), l = [];
	for (let e of o) !("path" in e) || !e.path || l.push({
		path: ln(e.path),
		element: /* @__PURE__ */ J(an, {
			redirectTo: a,
			children: e.element
		})
	});
	for (let e of s) !("path" in e) || !e.path || l.push({
		path: ln(e.path),
		element: e.element
	});
	return c.length > 0 && l.push({
		path: "/",
		element: /* @__PURE__ */ J(rn, {
			redirectTo: i,
			children: /* @__PURE__ */ J(tn, {
				navItems: e,
				loginPath: i,
				...n
			})
		}),
		children: c.map(fn)
	}), l.push({
		path: "*",
		element: /* @__PURE__ */ J(p, {
			to: a,
			replace: !0
		})
	}), g(l, { basename: "/".replace(/\/$/, "") || void 0 });
}
//#endregion
//#region src/app/AdminApp.tsx
function mn({ navItems: e, routes: t, authRedirects: n, layoutProps: r, theme: i, direction: a, locale: o, labels: s }) {
	let c = l(() => pn({
		navItems: e,
		children: t,
		layoutProps: r,
		redirects: n
	}), [
		e,
		t,
		r,
		n
	]);
	return /* @__PURE__ */ J(it, {
		...i,
		direction: a,
		locale: o,
		labels: s,
		children: /* @__PURE__ */ J(h, { router: c })
	});
}
//#endregion
//#region src/context/DataProvider.tsx
var hn = t(null);
function gn({ children: e, value: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ J(hn.Provider, {
		value: n,
		children: e
	});
}
function _n() {
	let e = o(hn);
	if (!e) throw Error("useDataProvider must be used within DataProvider");
	return e;
}
//#endregion
//#region src/data/resourceHandlers.ts
function vn(e) {
	return "handlers" in e ? e : { handlers: e };
}
function yn(e, t, n) {
	if (!(!e || !t) && !Wt(e, t, n)) throw Error("Forbidden");
}
function bn(e, t) {
	let { can: n, guard: r, parseFormError: i } = t ?? {}, a = (t) => {
		let n = e[t];
		if (!n) throw Error(`Unknown resource: ${t}`);
		return vn(n);
	};
	return {
		async getList(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "list"), yn(n, o, "list"), i.getList(t);
		},
		async getOne(e, t, i) {
			let { handlers: o, permissions: s } = a(e);
			return r?.(e, "read"), yn(n, s, "read"), o.getOne(t, i);
		},
		async create(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "add"), yn(n, o, "add"), i.create(t);
		},
		async update(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "change"), yn(n, o, "change"), i.update(t);
		},
		async delete(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "delete"), yn(n, o, "delete"), i.delete(t);
		},
		parseFormError: i
	};
}
//#endregion
//#region src/data/abortError.ts
function xn(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.name === "AbortError" || t.name === "CanceledError" || t.code === "ERR_CANCELED";
}
//#endregion
//#region src/data/parseFormErrorHelpers.ts
var Sn = "Expected HTTP 400 with a JSON object such as `{ \"field_name\": [\"message\"] }` or `{ \"non_field_errors\": [\"message\"] }`.", Cn = 300;
function Q(e) {
	if (typeof e == "string") return [e];
	if (Array.isArray(e)) {
		let t = e.filter((e) => typeof e == "string");
		if (t.length) return t;
	}
	return [];
}
function wn(e) {
	return e.length === 1 ? e[0] : e;
}
function Tn(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function En(e) {
	return typeof Response < "u" && e instanceof Response ? !0 : typeof e == "object" && !!e && typeof e.json == "function" && typeof e.status == "number" && e.headers != null;
}
function Dn(e, t) {
	if (t) return t;
	if (e === null) return "(no JSON body)";
	try {
		let t = JSON.stringify(e);
		return t.length > Cn ? `${t.slice(0, Cn)}…` : t;
	} catch {
		return String(e);
	}
}
function On(e, t) {
	return `Non-standard validation response. ${Sn} Received: ${Dn(e, t?.hint)}`;
}
function kn(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	if (!t || typeof t != "object") return null;
	let n = t.status;
	return typeof n == "number" && (n === 400 || n === 422) ? n : null;
}
function An(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	return En(t) ? t.headers.get("content-type") : null;
}
function jn(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (Tn(t.body)) return t.body;
	if (Tn(t.data)) return t.data;
	let n = t.response;
	if (n && typeof n == "object" && !Array.isArray(n)) {
		let e = n.data;
		if (Tn(e)) return e;
	}
	return null;
}
function Mn(e) {
	if (Tn(e)) return e;
	if (Array.isArray(e)) {
		let t = Q(e);
		return t.length ? { non_field_errors: wn(t) } : null;
	}
	return null;
}
async function Nn(e) {
	let t = jn(e);
	if (t) return t;
	if (!e || typeof e != "object") return null;
	let n = e.response;
	if (!En(n)) return null;
	let r = n.headers.get("content-type");
	if (!r || !/application\/json/i.test(r)) return null;
	try {
		return Mn(await n.clone().json());
	} catch {
		return null;
	}
}
function Pn(e) {
	return Array.isArray(e) ? e.some((e) => e && typeof e == "object" && !Array.isArray(e) && Object.values(e).some((e) => Q(e).length > 0)) : !1;
}
function Fn(e, t, n) {
	t.forEach((t, r) => {
		if (!(!t || typeof t != "object" || Array.isArray(t))) for (let [i, a] of Object.entries(t)) {
			let t = Q(a);
			t.length && (n[`${e}.${r}.${i}`] = wn(t));
		}
	});
}
function In(e, t) {
	return {
		fields: Object.keys(e).length ? e : void 0,
		global: t.length ? t : void 0
	};
}
var Ln = new Set(["non_field_errors", "detail"]);
function Rn(e) {
	let t = {}, n = [];
	for (let [r, i] of Object.entries(e)) {
		if (Ln.has(r)) {
			n.push(...Q(i));
			continue;
		}
		if (Pn(i)) {
			Fn(r, i, t);
			continue;
		}
		let e = Q(i);
		e.length && (t[r] = wn(e));
	}
	return !Object.keys(t).length && !n.length ? null : In(t, n);
}
function zn(e, t) {
	let n = jn(e);
	return n ? Rn(n) : null;
}
function Bn(e, t, n) {
	let r = jn(e);
	if (!r) return null;
	let i = n?.camelCase ?? !0, a = n?.fieldMap, o = {}, s = [];
	n?.includeSummary && (s.push(...Q(r.title)), s.push(...Q(r.message)));
	let c = r.errors;
	if (c && typeof c == "object" && !Array.isArray(c)) for (let [e, t] of Object.entries(c)) {
		let n = a?.[e] ?? (i ? Un(e) : e), r = Q(t);
		r.length && (o[n] = wn(r));
	}
	return !Object.keys(o).length && !s.length ? null : In(o, s);
}
function Vn(e, t, n) {
	let r = jn(e);
	if (!r) return null;
	let i = {}, a = [], o = n?.fieldMap, s = r.errors;
	if (Array.isArray(s)) for (let e of s) {
		if (!e || typeof e != "object") continue;
		let t = e, n = typeof t.path == "string" && t.path || typeof t.param == "string" && t.param || typeof t.field == "string" && t.field, r = Q(t.msg)[0] ?? Q(t.message)[0];
		r && (n ? Hn(i, o?.[n] ?? n, r) : a.push(r));
	}
	else if (s && typeof s == "object") for (let [e, t] of Object.entries(s)) {
		let n = o?.[e] ?? e, r = Q(t);
		r.length && (i[n] = wn(r));
	}
	let c = r.details;
	if (Array.isArray(c)) for (let e of c) {
		if (!e || typeof e != "object") continue;
		let t = e, n = (Array.isArray(t.path) ? t.path : []).map((e) => String(e)).join("."), r = Q(t.message)[0];
		if (r) if (n) {
			let e = o?.[n] ?? n;
			i[e] = r;
		} else a.push(r);
	}
	return a.push(...Q(r.error)), !Object.keys(i).length && !a.length ? null : In(i, a);
}
function Hn(e, t, n) {
	let r = e[t];
	if (!r) {
		e[t] = n;
		return;
	}
	e[t] = Array.isArray(r) ? [...r, n] : [r, n];
}
function Un(e) {
	return e && e.charAt(0).toLowerCase() + e.slice(1);
}
//#endregion
//#region src/data/inMemoryList.ts
function Wn(e, t) {
	return e === t || String(e) === String(t);
}
function Gn(e, t) {
	let n = e.find((e) => Wn(e.id, t));
	if (!n) throw Error("Not found");
	return n;
}
function Kn(e, t) {
	if (t.length === 0) return e;
	let n = (e) => e === "DESC" ? -1 : 1;
	return [...e].sort((e, r) => {
		for (let { field: i, order: a } of t) {
			let t = e[i], o = r[i];
			if (t === o) continue;
			if (t == null) return -1 * n(a);
			if (o == null) return 1 * n(a);
			if (typeof t == "number" && typeof o == "number") return t < o ? -n(a) : n(a);
			let s = String(t).localeCompare(String(o));
			if (s !== 0) return s * n(a);
		}
		return 0;
	});
}
function qn(e, t) {
	return t == null || t === "" ? !0 : Array.isArray(t) ? t.length === 0 ? !0 : Array.isArray(e) ? t.some((t) => e.includes(t)) : t.includes(e) : Array.isArray(e) ? e.includes(t) : typeof t == "string" && typeof e == "string" ? e.toLowerCase().includes(t.toLowerCase()) : e === t;
}
function Jn(e, t) {
	return t ? e.filter((e) => Object.entries(t).every(([t, n]) => qn(e[t], n))) : e;
}
function Yn(e, t, n) {
	let r = (t - 1) * n;
	return {
		data: e.slice(r, r + n),
		total: e.length
	};
}
function Xn(e, t) {
	let { pagination: n, sort: r, filter: i } = t, a = Jn(e, i);
	if (r) {
		let e = Array.isArray(r) ? r : [r];
		e.length > 0 && e[0]?.field && (a = Kn(a, e));
	}
	return n ? Yn(a, n.page, n.perPage) : {
		data: a,
		total: a.length
	};
}
//#endregion
//#region src/data/createMemoryResourceHandlers.ts
function Zn(e) {
	let t = (e) => e, n = e.mapCreate ?? ((e, t) => ({
		...e,
		id: t
	})), r = e.applyUpdate ?? ((e, t) => ({
		...e,
		...t,
		id: e.id
	}));
	return {
		async getList(n) {
			return Xn(t(e.scopeList ? e.scopeList(e.getRows(), n) : e.getRows()), n);
		},
		async getOne(t, n) {
			return { data: Gn(e.getRows(), t) };
		},
		async create(t) {
			let r = n(t, e.nextId());
			return e.getRows().push(r), { data: r };
		},
		async update({ id: t, data: n }) {
			let i = Gn(e.getRows(), t), a = r(i, n);
			return Object.assign(i, a), { data: i };
		},
		async delete(t) {
			let n = e.getRows(), r = n.findIndex((e) => Wn(e.id, t));
			if (r < 0) return { data: null };
			let [i] = n.splice(r, 1);
			return e.afterDelete?.(i), { data: i };
		}
	};
}
//#endregion
//#region src/data/createRestResourceHandlers.ts
function Qn(e) {
	return {
		async getList(t) {
			return e.list(t);
		},
		async getOne(t, n) {
			return { data: await e.retrieve(t, n) };
		},
		async create(t) {
			let n = t instanceof FormData ? t : e.transformCreate ? e.transformCreate(t) : t;
			return { data: await e.create(n) };
		},
		async update({ id: t, data: n }) {
			let r = n instanceof FormData ? n : e.transformUpdate ? e.transformUpdate(n) : n;
			return { data: await e.update(t, r) };
		},
		async delete(t) {
			return await e.destroy(t), { data: null };
		}
	};
}
//#endregion
//#region src/data/sortHelpers.ts
function $n(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function er(e) {
	let t = $n(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function tr(e) {
	let t = $n(e);
	if (t.length !== 0) return t.map((e) => `${e.field} ${e.order === "DESC" ? "desc" : "asc"}`).join(",");
}
function nr(e) {
	let t = $n(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
//#endregion
//#region src/components/AuthAlternateLink.tsx
function rr({ prompt: e, linkText: t, to: n }) {
	return /* @__PURE__ */ Y(G.Paragraph, {
		type: "secondary",
		style: {
			textAlign: "center",
			marginBottom: 0
		},
		children: [
			e,
			" ",
			/* @__PURE__ */ J(f, {
				to: n,
				children: t
			})
		]
	});
}
//#endregion
//#region src/layouts/AuthPageLayout.tsx
function ir({ children: e, brand: t, footer: n, showThemeToolbar: r = !0 }) {
	let { token: i } = K.useToken();
	return /* @__PURE__ */ Y(j, {
		vertical: !0,
		align: "stretch",
		style: {
			height: "100dvh",
			maxHeight: "100dvh",
			width: "100%",
			overflow: "hidden",
			background: i.colorBgLayout
		},
		children: [
			r ? /* @__PURE__ */ J(j, {
				justify: "flex-end",
				style: {
					flexShrink: 0,
					width: "100%",
					padding: 16,
					background: i.colorBgLayout
				},
				children: /* @__PURE__ */ J(xt, {})
			}) : null,
			t ? /* @__PURE__ */ J("div", {
				style: {
					flexShrink: 0,
					textAlign: "center",
					padding: "0 24px 16px"
				},
				children: t
			}) : null,
			/* @__PURE__ */ J(Ct, {
				style: {
					flex: 1,
					minHeight: 0,
					width: "100%",
					background: i.colorBgLayout
				},
				children: /* @__PURE__ */ Y(j, {
					vertical: !0,
					align: "center",
					justify: "flex-start",
					style: {
						width: "100%",
						minHeight: "100%",
						padding: "0 24px 24px"
					},
					children: [e, n ? /* @__PURE__ */ J("div", {
						style: {
							marginTop: 16,
							width: "100%",
							maxWidth: 520
						},
						children: n
					}) : null]
				})
			})
		]
	});
}
//#endregion
//#region src/pages/LoginPage.tsx
function ar({ title: e, description: t, logo: n, brand: r, extraFields: i, showThemeToolbar: a = !0, afterLoginPath: o = "/", alternateAuth: s, footer: c }) {
	let { login: l } = Ot(), { labels: u } = Z(), d = e ?? u.signIn, f = t === void 0 ? u.loginDescription : t, p = v();
	return /* @__PURE__ */ J(ir, {
		brand: r ?? n,
		footer: c ?? (s ? /* @__PURE__ */ J(rr, {
			prompt: s.prompt ?? u.noAccountPrompt,
			linkText: s.linkText,
			to: s.to
		}) : null),
		showThemeToolbar: a,
		children: /* @__PURE__ */ Y(E, {
			style: {
				width: "100%",
				maxWidth: 360
			},
			title: d,
			children: [f ? /* @__PURE__ */ J(G.Paragraph, {
				type: "secondary",
				style: { marginTop: 0 },
				children: f
			}) : null, /* @__PURE__ */ Y(M, {
				layout: "vertical",
				onFinish: async (e) => {
					await l({
						username: String(e.username ?? ""),
						password: String(e.password ?? ""),
						...e
					}), p(o, { replace: !0 });
				},
				children: [
					/* @__PURE__ */ J(M.Item, {
						name: "username",
						label: u.username,
						rules: [{
							required: !0,
							message: u.required
						}],
						children: /* @__PURE__ */ J(F, { autoComplete: "username" })
					}),
					/* @__PURE__ */ J(M.Item, {
						name: "password",
						label: u.password,
						rules: [{
							required: !0,
							message: u.required
						}],
						children: /* @__PURE__ */ J(F.Password, { autoComplete: "current-password" })
					}),
					i,
					/* @__PURE__ */ J(M.Item, {
						style: { marginBottom: 0 },
						children: /* @__PURE__ */ J(T, {
							type: "primary",
							htmlType: "submit",
							block: !0,
							children: u.logIn
						})
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/pages/PlaceholderPage.tsx
function or({ title: e }) {
	return /* @__PURE__ */ J(G.Title, {
		level: 3,
		style: { marginTop: 0 },
		children: e
	});
}
//#endregion
//#region src/components/AppHub.tsx
function sr({ apps: e, menuItems: t, onAppClick: n, onMenuClick: r, menuSearchPlaceholder: i, className: a, maxWidth: o = 960, loading: s = !1 }) {
	let c = v(), { token: u } = K.useToken(), [f, p] = d(""), { labels: m } = Z(), h = (e) => {
		if (n) {
			n(e);
			return;
		}
		c(e.path);
	}, g = (e) => {
		if (r) {
			r(e);
			return;
		}
		c(e.path);
	}, _ = f.trim(), y = l(() => t && _ ? zt(t, _) : [], [t, _]), b = !!(t && _);
	return /* @__PURE__ */ Y("div", {
		className: a,
		style: {
			width: "100%",
			maxWidth: o,
			marginInline: "auto",
			paddingInline: u.paddingMD
		},
		children: [t?.length && !s ? /* @__PURE__ */ J("div", {
			style: {
				maxWidth: 480,
				margin: "0 auto 24px"
			},
			children: /* @__PURE__ */ J(St, {
				value: f,
				onChange: p,
				placeholder: i ?? m.searchMenusAcrossApps,
				variant: "app"
			})
		}) : null, s ? /* @__PURE__ */ J("div", {
			style: {
				display: "flex",
				justifyContent: "center",
				padding: u.paddingXL
			},
			children: /* @__PURE__ */ J(U, { size: "large" })
		}) : b ? /* @__PURE__ */ J(R, {
			bordered: !0,
			dataSource: y,
			locale: { emptyText: m.noMenusMatch },
			style: {
				background: u.colorBgContainer,
				borderRadius: u.borderRadiusLG
			},
			renderItem: (e) => {
				let t = e.Icon;
				return /* @__PURE__ */ J(R.Item, {
					style: { cursor: "pointer" },
					onClick: () => g(e),
					children: /* @__PURE__ */ J(R.Item.Meta, {
						avatar: t ? /* @__PURE__ */ J("span", {
							style: {
								fontSize: 20,
								lineHeight: 1
							},
							children: /* @__PURE__ */ J(t, {})
						}) : void 0,
						title: It(e),
						description: e.group
					})
				});
			}
		}) : /* @__PURE__ */ J(re, {
			gutter: [16, 16],
			justify: "center",
			children: e.map((e) => {
				let t = e.Icon;
				return /* @__PURE__ */ J(D, {
					xs: 12,
					sm: 8,
					md: 6,
					lg: 4,
					style: { maxWidth: 200 },
					children: /* @__PURE__ */ J(E, {
						hoverable: !0,
						onClick: () => h(e),
						styles: { body: {
							textAlign: "center",
							padding: u.paddingLG
						} },
						children: /* @__PURE__ */ Y(H, {
							orientation: "vertical",
							size: "middle",
							children: [t ? /* @__PURE__ */ J("span", {
								style: {
									fontSize: 40,
									lineHeight: 1
								},
								children: /* @__PURE__ */ J(t, {})
							}) : null, /* @__PURE__ */ J(G.Text, {
								strong: !0,
								children: e.label
							})]
						})
					})
				}, e.path);
			})
		})]
	});
}
//#endregion
//#region src/components/AppLauncherButton.tsx
function cr({ hubPath: e = "/", label: t, onClick: n }) {
	let r = v(), { labels: i } = Z();
	return /* @__PURE__ */ J(T, {
		type: "text",
		icon: /* @__PURE__ */ J(ue, {}),
		onClick: () => {
			if (n) {
				n();
				return;
			}
			r(e);
		},
		children: t ?? i.apps
	});
}
//#endregion
//#region src/crud/utils/sortQueryParam.ts
function lr(e) {
	if (!e) return [];
	let t = [];
	for (let n of e.split(",").map((e) => e.trim()).filter(Boolean)) {
		if (n.includes(":")) {
			let [e, r] = n.split(":");
			if (!e) continue;
			let i = r?.toLowerCase() === "desc" ? "DESC" : "ASC";
			t.push({
				field: e,
				order: i
			});
			continue;
		}
		n.startsWith("-") && n.length > 1 ? t.push({
			field: n.slice(1),
			order: "DESC"
		}) : t.push({
			field: n,
			order: "ASC"
		});
	}
	return t;
}
function ur(e) {
	return e.length === 0 ? null : e.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function dr(e) {
	return new Map(e.map((e, t) => [e.field, t + 1]));
}
//#endregion
//#region src/crud/context/ListContext.tsx
var fr = t(null);
function pr({ children: e, toggleSort: t, sort: n }) {
	let [r, i] = d([]), o = l(() => new Set(n.map((e) => e.field)), [n]), s = l(() => new Map(n.map((e) => [e.field, e.order])), [n]), c = l(() => dr(n), [n]), u = a((e) => (i((t) => {
		let n = t.findIndex((t) => t.key === e.key);
		if (n < 0) return [...t, e];
		if (t[n] === e) return t;
		let r = [...t];
		return r[n] = e, r;
	}), () => {
		i((t) => t.filter((t) => t.key !== e.key));
	}), []), f = l(() => ({
		columns: r,
		toggleSort: t,
		sortFields: o,
		sortOrders: s,
		sortPriorities: c,
		registerColumn: u
	}), [
		r,
		t,
		o,
		s,
		c,
		u
	]);
	return /* @__PURE__ */ J(fr.Provider, {
		value: f,
		children: e
	});
}
function mr() {
	let e = o(fr);
	if (!e) throw Error("Column components must be used within ResourceList");
	return e;
}
function hr(e) {
	let { registerColumn: t } = mr();
	s(() => t(e), [t, e]);
}
//#endregion
//#region src/crud/utils/useDebouncedValue.ts
function gr(e, t) {
	let [n, r] = d(e);
	return s(() => {
		if (t <= 0) {
			r(e);
			return;
		}
		let n = window.setTimeout(() => r(e), t);
		return () => window.clearTimeout(n);
	}, [e, t]), t <= 0 ? e : n;
}
//#endregion
//#region src/crud/filters/TextFilter.tsx
var _r = 300;
function vr(e) {
	if (!(e == null || e === "")) return String(e);
}
function yr({ value: e, onChange: t, placeholder: n, debounceMs: r }) {
	let [i, a] = d(() => e ?? ""), o = gr(i, r);
	return s(() => {
		a(e ?? "");
	}, [e]), s(() => {
		if (r <= 0 || o !== i) return;
		let n = vr(o);
		n !== vr(e) && t(n);
	}, [
		o,
		i,
		r,
		t,
		e
	]), /* @__PURE__ */ J(F, {
		allowClear: !0,
		placeholder: n,
		value: i,
		onChange: (e) => {
			let n = e.target.value;
			a(n), (r <= 0 || n === "") && t(vr(n));
		},
		style: { minWidth: 160 }
	});
}
function br({ source: e, label: t, placeholder: n, debounceMs: r }) {
	let i = Cr(), a = r ?? i?.textFilterDebounceMs ?? 300;
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: r, onChange: i }) => /* @__PURE__ */ J(yr, {
			value: r,
			onChange: i,
			placeholder: n ?? t ?? e,
			debounceMs: a
		})
	}), [
		e,
		t,
		n,
		a
	])), null;
}
//#endregion
//#region src/crud/context/FilterContext.tsx
var xr = t(null);
function Sr({ children: e, values: t, setFilterValue: n, setFilterValues: r, clearFilters: i, textFilterDebounceMs: o = 300 }) {
	let [s, c] = d([]), u = a((e) => (c((t) => {
		let n = t.findIndex((t) => t.key === e.key);
		if (n < 0) return [...t, e];
		if (t[n] === e) return t;
		let r = [...t];
		return r[n] = e, r;
	}), () => {
		c((t) => t.filter((t) => t.key !== e.key));
	}), []), f = l(() => ({
		filters: s,
		values: t,
		setFilterValue: n,
		setFilterValues: r,
		clearFilters: i,
		registerFilter: u,
		textFilterDebounceMs: o
	}), [
		s,
		t,
		n,
		r,
		i,
		u,
		o
	]);
	return /* @__PURE__ */ J(xr.Provider, {
		value: f,
		children: e
	});
}
function Cr() {
	return o(xr);
}
function wr(e) {
	let t = Cr()?.registerFilter;
	s(() => {
		if (t) return t(e);
	}, [t, e]);
}
//#endregion
//#region src/crud/context/FormContext.tsx
var Tr = t(null);
function Er({ children: e, resource: t, isNew: n, disabled: r }) {
	return /* @__PURE__ */ J(Tr.Provider, {
		value: {
			resource: t,
			isNew: n,
			disabled: r
		},
		children: e
	});
}
function Dr() {
	return o(Tr);
}
//#endregion
//#region src/crud/context/FormSectionContext.tsx
var Or = t(null);
function kr({ sourcesRef: e, children: t }) {
	return /* @__PURE__ */ J(Or.Provider, {
		value: e,
		children: t
	});
}
function Ar() {
	return o(Or);
}
//#endregion
//#region src/crud/context/PayloadFieldsContext.tsx
var jr = t(null);
function Mr({ children: e, fieldsRef: t }) {
	return /* @__PURE__ */ J(jr.Provider, {
		value: t,
		children: e
	});
}
function Nr() {
	return o(jr);
}
function Pr(e, t = !0) {
	let n = Nr();
	s(() => {
		if (!(!t || !n)) return n.current.add(e), () => {
			n.current.delete(e);
		};
	}, [
		n,
		e,
		t
	]);
}
function Fr(e, t = !0) {
	let n = Ar();
	s(() => {
		if (!(!t || !n)) return n.current.add(e), () => {
			n.current.delete(e);
		};
	}, [
		n,
		e,
		t
	]);
}
//#endregion
//#region src/crud/context/InlineFieldsRegistry.tsx
var Ir = t(null);
function Lr({ children: e, registryRef: t }) {
	return /* @__PURE__ */ J(Ir.Provider, {
		value: t,
		children: e
	});
}
function Rr() {
	return o(Ir);
}
function zr(e, t, n, r, i = !0) {
	let a = Rr();
	s(() => {
		if (!(!i || !a)) return a.current.set(e, {
			field: e,
			sources: t,
			payloadKey: n,
			transformRows: r
		}), () => {
			a.current.delete(e);
		};
	}, [
		a,
		e,
		t,
		n,
		r,
		i
	]);
}
//#endregion
//#region src/crud/FormGlobalErrorsAlert.tsx
function Br({ errors: e }) {
	let { labels: t } = Z();
	return e.length ? e.length === 1 ? /* @__PURE__ */ J(x, {
		type: "error",
		title: e[0],
		showIcon: !0,
		style: { marginBottom: 16 }
	}) : /* @__PURE__ */ J(x, {
		type: "error",
		title: t.couldNotSave,
		showIcon: !0,
		style: { marginBottom: 16 },
		description: /* @__PURE__ */ J("ul", {
			style: {
				margin: 0,
				paddingInlineStart: 20
			},
			children: e.map((e) => /* @__PURE__ */ J("li", { children: e }, e))
		})
	}) : null;
}
//#endregion
//#region src/crud/utils/formErrors.ts
function Vr(e, t = "Please fix the errors below.") {
	e.warning(t);
}
function Hr(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function Ur(e) {
	return Array.isArray(e) ? e.join(", ") : e;
}
function Wr(e, t, n) {
	if (t.has(e)) return !0;
	let r = e.match(/^([^.]+)\.(\d+)\.([^.]+)$/);
	if (!r) return !1;
	let [, i, , a] = r;
	return n.get(i)?.sources.includes(a) ?? !1;
}
function Gr(e, t, n) {
	let r = {}, i = [...Hr(e.global)];
	for (let [a, o] of Object.entries(e.fields ?? {})) Wr(a, t, n) ? r[a] = o : i.push(Ur(o));
	return {
		fieldErrors: r,
		globalErrors: i
	};
}
function Kr(e, t) {
	for (let [n, r] of Object.entries(t)) e.setError(n, {
		type: "server",
		message: Ur(r)
	});
}
function qr(e) {
	let t = An(e);
	if (t && !/application\/json/i.test(t)) return `non-JSON response (Content-Type: ${t})`;
}
async function Jr(e, t, n, r, i) {
	let a = await Nn(n);
	if (a != null) {
		let n = e.parseFormError?.({ body: a }, r);
		if (n) {
			let e = new Set(i.payloadFields), r = /* @__PURE__ */ new Map();
			for (let e of i.inlineRegistry) r.set(e.field, e);
			let { fieldErrors: a, globalErrors: o } = Gr(n, e, r);
			if (Object.keys(a).length || o.length) return Kr(t, a), {
				handled: !0,
				globalErrors: o
			};
		}
		return {
			handled: !0,
			globalErrors: [On(a)]
		};
	}
	return kn(n) == null ? {
		handled: !1,
		globalErrors: []
	} : {
		handled: !0,
		globalErrors: [On(null, { hint: qr(n) })]
	};
}
//#endregion
//#region src/crud/utils/getFormValue.ts
function Yr(e, t) {
	let n = t.split("."), r = e;
	for (let e of n) {
		if (typeof r != "object" || !r) return;
		r = r[e];
	}
	return r;
}
//#endregion
//#region src/crud/utils/setFormValue.ts
function Xr(e, t, n) {
	let r = t.split("."), i = e;
	for (let e = 0; e < r.length - 1; e++) {
		let t = r[e], n = i[t];
		(typeof n != "object" || !n || Array.isArray(n)) && (i[t] = {}), i = i[t];
	}
	i[r[r.length - 1]] = n;
}
//#endregion
//#region src/crud/utils/buildFormPayload.ts
function Zr(e, t) {
	if (t.length === 0) return { ...e };
	let n = {};
	for (let r of t) {
		let t = Yr(e, r);
		t !== void 0 && Xr(n, r, t);
	}
	return n;
}
//#endregion
//#region src/crud/utils/buildInlineRowsPayload.ts
function Qr(e, t, n) {
	if (!Array.isArray(e)) return [];
	let r = e.map((e) => {
		if (!e || typeof e != "object") return {};
		let n = e, r = {};
		for (let e of t) {
			let t = Yr(n, e);
			t !== void 0 && Xr(r, e, t);
		}
		let i = n.id;
		return i != null && (r.id = i), r;
	});
	return n?.transformRows ? n.transformRows(r) : r;
}
//#endregion
//#region src/crud/utils/hasUploadValues.ts
function $r(e) {
	return e instanceof Blob ? !0 : Array.isArray(e) ? e.some($r) : e && typeof e == "object" ? Object.values(e).some($r) : !1;
}
//#endregion
//#region src/crud/utils/uploadReferenceUtils.ts
function ei(e) {
	return /^https?:\/\//i.test(e) || e.startsWith("/media/");
}
function ti(e, t) {
	if (!t) return e;
	if (typeof e == "string") return ei(e) ? void 0 : e;
	if (Array.isArray(e)) return e.map((e) => ti(e, t)).filter((e) => e !== void 0);
	if (e && typeof e == "object" && !(e instanceof Blob)) {
		let n = {};
		for (let [r, i] of Object.entries(e)) {
			let e = ti(i, t);
			e !== void 0 && (n[r] = e);
		}
		return n;
	}
	return e;
}
function ni(e, t = !0) {
	return ti(e, t);
}
//#endregion
//#region src/crud/utils/toFormData.ts
function ri(e, t) {
	return /\[[0-9]+\]$/.test(e) ? `${e}${t}` : `${e}.${t}`;
}
function ii(e, t, n, r) {
	if (n !== void 0) {
		if (n === null) {
			e.append(t, "");
			return;
		}
		if (n instanceof Blob) {
			e.append(t, n);
			return;
		}
		if (typeof n == "boolean" || typeof n == "number") {
			e.append(t, String(n));
			return;
		}
		if (typeof n == "string") {
			if (r.skipExistingUploadUrls && ei(n)) return;
			e.append(t, n);
			return;
		}
		if (Array.isArray(n)) {
			n.forEach((n, i) => {
				ii(e, `${t}[${i}]`, n, r);
			});
			return;
		}
		if (typeof n == "object") {
			for (let [i, a] of Object.entries(n)) ii(e, ri(t, i), a, r);
			return;
		}
		e.append(t, String(n));
	}
}
function ai(e, t) {
	let n = { skipExistingUploadUrls: t?.skipExistingUploadUrls ?? !0 }, r = new FormData();
	for (let [t, i] of Object.entries(e)) ii(r, t, i, n);
	return r;
}
//#endregion
//#region src/crud/utils/prepareFormSubmitBody.ts
function oi(e, t) {
	let n = t?.skipExistingUploadUrls ?? !0;
	return $r(e) ? ai(e, t) : ni(e, n);
}
//#endregion
//#region src/crud/utils/buildResourceFormSubmitBody.ts
function si(e, t, n, r) {
	let i = Zr(e, t);
	if (n) for (let t of n) {
		let n = e[t.field], r = t.payloadKey ?? t.field;
		i[r] = Qr(n, t.sources, { transformRows: t.transformRows });
	}
	return oi(i, r);
}
//#endregion
//#region src/crud/utils/useAbortableEffect.ts
function ci(e, t) {
	s(() => {
		let t = new AbortController();
		return e(t.signal), () => t.abort();
	}, t);
}
//#endregion
//#region src/crud/utils/useFormRecord.ts
function li({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, defaultValues: s, enabled: c = !0 }) {
	let [l, u] = d(!r), { labels: f } = Z(), [p, m] = d(0), h = a(async (a) => {
		if (r || !n) {
			s ? i.reset({ ...s }) : i.reset({}), u(!1);
			return;
		}
		u(!0);
		try {
			let r = await e.getOne(t, n, { signal: a });
			if (a?.aborted) return;
			i.reset(r.data), m((e) => e + 1);
		} catch (e) {
			xn(e) || o.error(e instanceof Error ? e.message : f.loadFailed);
		} finally {
			a?.aborted || u(!1);
		}
	}, [
		e,
		t,
		n,
		r,
		i,
		o,
		s,
		f
	]);
	return ci((e) => {
		if (c) return h(e);
	}, [c, h]), {
		loading: l,
		formVersion: p
	};
}
function ui({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, modal: s, payloadFieldsRef: c, inlineRegistryRef: l, setGlobalErrors: u, onSuccess: f }) {
	let [p, m] = d(!1), { labels: h } = Z();
	return {
		onSubmit: a(async (a) => {
			u([]), m(!0);
			try {
				let i = si(a, Array.from(c.current), l.current.values()), o, u;
				if (r) o = (await e.create(t, i)).data, u = h.created;
				else if (n) o = (await e.update(t, {
					id: n,
					data: i
				})).data, u = h.updated;
				else return;
				s.success({
					title: u,
					okText: h.ok,
					closable: !1,
					maskClosable: !1,
					keyboard: !1,
					onOk: () => {
						f?.(o);
					}
				});
			} catch (n) {
				let { handled: a, globalErrors: s } = await Jr(e, i, n, {
					resource: t,
					mutation: r ? "create" : "update",
					inlineFieldPaths: Array.from(l.current.keys())
				}, {
					payloadFields: c.current,
					inlineRegistry: l.current.values()
				});
				a ? (u(s), Vr(o, h.fixErrorsBelow)) : (u([]), o.error(n instanceof Error ? n.message : h.saveFailed));
			} finally {
				m(!1);
			}
		}, [
			e,
			t,
			n,
			r,
			i,
			o,
			s,
			c,
			l,
			u,
			f,
			h
		]),
		saving: p
	};
}
//#endregion
//#region src/crud/ResourceRecordForm.tsx
function di({ resource: e, id: t, children: r, defaultValues: i, enabled: a = !0, canSave: o = !0, onCancel: s, cancelHref: c, onSuccess: l, loadingMode: p = "overlay", readOnly: m }) {
	let { labels: h } = Z(), g = t === "new" || !t, _ = g ? void 0 : t, v = _n(), { message: y, modal: b } = S.useApp(), x = u(/* @__PURE__ */ new Set()), C = u(/* @__PURE__ */ new Map()), [w, E] = d([]), D = Ne({ defaultValues: i }), { loading: O, formVersion: k } = li({
		dp: v,
		resource: e,
		id: _,
		isNew: g,
		form: D,
		message: y,
		defaultValues: i,
		enabled: a
	}), { onSubmit: A, saving: ee } = ui({
		dp: v,
		resource: e,
		id: _,
		isNew: g,
		form: D,
		message: y,
		modal: b,
		payloadFieldsRef: x,
		inlineRegistryRef: C,
		setGlobalErrors: E,
		onSuccess: l
	}), j = Ie({
		control: D.control,
		disabled: !m
	}), N = !g && !!m?.(j ?? D.getValues()), P = O || ee, F = !g && !D.formState.isDirty, I = () => {
		D.handleSubmit(A, () => {
			Vr(y, h.fixErrorsBelow);
		})();
	}, L = /* @__PURE__ */ J(T, {
		disabled: P,
		onClick: c ? void 0 : s,
		children: N ? h.back : h.cancel
	}), R = /* @__PURE__ */ J(Er, {
		resource: e,
		isNew: g,
		disabled: N,
		children: /* @__PURE__ */ J(Mr, {
			fieldsRef: x,
			children: /* @__PURE__ */ J(Lr, {
				registryRef: C,
				children: /* @__PURE__ */ Y("div", {
					style: { position: "relative" },
					children: [P && p === "overlay" ? /* @__PURE__ */ J("div", {
						style: {
							position: "absolute",
							inset: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							zIndex: 1
						},
						children: /* @__PURE__ */ J(U, {})
					}) : null, /* @__PURE__ */ n(je, {
						...D,
						key: k
					}, /* @__PURE__ */ Y(M, {
						layout: "vertical",
						onFinish: I,
						style: p === "overlay" ? {
							opacity: P ? .4 : 1,
							pointerEvents: P ? "none" : void 0
						} : void 0,
						children: [
							/* @__PURE__ */ J(Br, { errors: w }),
							r,
							/* @__PURE__ */ J(M.Item, {
								style: {
									marginTop: 16,
									marginBottom: 0
								},
								children: /* @__PURE__ */ Y(H, { children: [N ? null : /* @__PURE__ */ J(T, {
									type: "primary",
									htmlType: "submit",
									loading: ee,
									disabled: P || !o || F,
									children: h.save
								}), c ? /* @__PURE__ */ J(f, {
									to: c,
									children: L
								}) : L] })
							})
						]
					}))]
				})
			})
		})
	});
	return O && !ee && p === "replace" ? /* @__PURE__ */ J(U, {}) : R;
}
//#endregion
//#region src/crud/ResourceFormModal.tsx
function fi({ resource: e, editId: t, onClose: n, children: r, title: i, permissions: a, defaultValues: o, width: s = 560, onSuccess: c }) {
	let l = t === "new", u = t != null, d = Nt(), f = i ?? (l ? `New ${e}` : `Edit ${e}`), p = a ? Wt(d, a, l ? "add" : "change") : !0;
	return /* @__PURE__ */ J(B, {
		open: u,
		title: f,
		onCancel: n,
		footer: null,
		destroyOnHidden: !0,
		width: s,
		maskClosable: !1,
		children: /* @__PURE__ */ J(S, { children: /* @__PURE__ */ J(di, {
			resource: e,
			id: t ?? void 0,
			enabled: u,
			loadingMode: "overlay",
			defaultValues: o,
			canSave: p,
			onCancel: n,
			onSuccess: (e) => {
				c?.(e), n();
			},
			children: r
		}) })
	});
}
//#endregion
//#region src/crud/ListActionsBar.tsx
function pi({ selectedCount: e, total: t, allPageSelected: n, allMatchingSelected: r, onSelectAllMatching: i, onClearSelection: o, actions: s, onExecute: c, selectedIds: u, running: f = !1 }) {
	let { labels: p, t: m } = Z(), [h, g] = d(), _ = l(() => s.map((e) => ({
		value: e.key,
		label: e.label
	})), [s]), v = a(async () => {
		let t = s.find((e) => e.key === h);
		!t || e === 0 || (await c(t, u), g(void 0));
	}, [
		s,
		h,
		c,
		e,
		u
	]), y = n && !r && t > e;
	return /* @__PURE__ */ Y(H, {
		wrap: !0,
		style: {
			marginBottom: 16,
			width: "100%"
		},
		align: "center",
		children: [
			/* @__PURE__ */ J(G.Text, {
				type: "secondary",
				children: m("selectedOfTotal", {
					selected: e,
					total: t
				})
			}),
			e > 0 ? /* @__PURE__ */ J(T, {
				type: "link",
				size: "small",
				onClick: o,
				style: { padding: 0 },
				children: p.clearSelection
			}) : null,
			y ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(G.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ J(T, {
				type: "link",
				size: "small",
				onClick: i,
				style: { padding: 0 },
				children: m("selectAllMatching", { total: t })
			})] }) : null,
			r && t > 0 ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(G.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ J(G.Text, {
				type: "success",
				children: m("allSelected", { total: t })
			})] }) : null,
			/* @__PURE__ */ J(V, {
				placeholder: p.actionPlaceholder,
				style: { minWidth: 200 },
				options: _,
				value: h,
				onChange: g,
				disabled: e === 0 || f,
				allowClear: !0
			}),
			/* @__PURE__ */ J(T, {
				type: "primary",
				onClick: () => void v(),
				disabled: !h || e === 0 || f,
				loading: f,
				children: p.go
			})
		]
	});
}
//#endregion
//#region src/crud/utils/deleteEach.ts
async function mi(e, t) {
	let n = {
		done: 0,
		failed: 0
	};
	for (let r of e) try {
		await t(r), n.done += 1;
	} catch (e) {
		n.failed === 0 && (n.firstError = e), n.failed += 1;
	}
	return n;
}
//#endregion
//#region src/crud/types.ts
var hi = new Set([
	"page",
	"perPage",
	"sort",
	"create",
	"edit"
]), gi = 1, _i = 10;
function vi(e) {
	if (e.includes(",")) {
		let t = e.split(",").map((e) => e.trim()), n = t.map(Number);
		return n.every((e) => Number.isFinite(e)) ? n : t;
	}
	let t = Number(e);
	return e !== "" && Number.isFinite(t) && String(t) === e ? t : e === "true" ? !0 : e === "false" ? !1 : e;
}
function yi(e) {
	return e == null || e === "" ? null : Array.isArray(e) ? e.length === 0 ? null : e.map(String).join(",") : String(e);
}
function bi(e) {
	let [t, n] = b(), r = l(() => {
		let n = t.get("page"), r = t.get("perPage"), i = n ? Math.max(1, Number(n) || gi) : gi, a = r ? Math.max(1, Number(r) || _i) : _i, o = t.getAll("sort"), s = o.length > 0 ? o.flatMap((e) => lr(e)) : lr(t.get("sort")), c = { ...e };
		return t.forEach((e, n) => {
			if (hi.has(n)) return;
			let r = c[n];
			r === void 0 ? t.getAll(n).length > 1 ? c[n] = t.getAll(n).map(vi) : c[n] = vi(e) : c[n] = [...Array.isArray(r) ? r : [r], vi(e)];
		}), {
			page: i,
			perPage: a,
			sort: s,
			filter: c,
			createModal: t.has("create"),
			editId: t.get("edit")
		};
	}, [t, e]), i = a((e) => {
		n((t) => {
			let n = new URLSearchParams(t);
			return e(n), n;
		}, { replace: !0 });
	}, [n]), o = a((e) => {
		i((t) => {
			for (let [n, r] of Object.entries(e)) {
				t.delete(n);
				let e = yi(r);
				e != null && t.set(n, e);
			}
			t.delete("page");
		});
	}, [i]);
	return [r, l(() => ({
		setPage: (e) => {
			i((t) => {
				e <= 1 ? t.delete("page") : t.set("page", String(e));
			});
		},
		setPerPage: (e) => {
			i((t) => {
				e === _i ? t.delete("perPage") : t.set("perPage", String(e)), t.delete("page");
			});
		},
		setSort: (e) => {
			i((t) => {
				t.delete("sort");
				let n = ur(e);
				n && t.set("sort", n);
			});
		},
		toggleSort: (e) => {
			i((t) => {
				let n = t.getAll("sort").flatMap((e) => lr(e)), r = n.findIndex((t) => t.field === e), i;
				i = r < 0 ? [...n, {
					field: e,
					order: "ASC"
				}] : n[r].order === "ASC" ? n.map((e, t) => t === r ? {
					...e,
					order: "DESC"
				} : e) : n.filter((e, t) => t !== r), t.delete("sort");
				let a = ur(i);
				a && t.set("sort", a);
			});
		},
		setFilter: (e, t) => o({ [e]: t }),
		patchFilters: o,
		setFilters: (e) => {
			i((t) => {
				for (let e of [...t.keys()]) hi.has(e) || t.delete(e);
				for (let [n, r] of Object.entries(e)) {
					let e = yi(r);
					e != null && t.set(n, e);
				}
				t.delete("page");
			});
		},
		openCreateModal: () => {
			i((e) => {
				e.set("create", "1"), e.delete("edit");
			});
		},
		openEditModal: (e) => {
			i((t) => {
				t.set("edit", String(e)), t.delete("create");
			});
		},
		closeModal: () => {
			i((e) => {
				e.delete("create"), e.delete("edit");
			});
		}
	}), [i, o])];
}
//#endregion
//#region src/crud/ResourceList.tsx
var xi = t(null);
function Si() {
	return o(xi);
}
function Ci(e) {
	return e == null || e === "" ? "—" : String(e);
}
function wi(e, t) {
	if (e.length === 0 || !t.showEdit && !t.showQuickEdit) return e;
	let [n, ...r] = e, i = n.render;
	return [{
		...n,
		render: (e, n, r) => {
			let a = i ? i(e, n, r) : Ci(e);
			return t.showEdit ? /* @__PURE__ */ J(f, {
				to: `${t.pathPrefix}/${String(n.id)}`,
				className: "ding-admin-row-edit-link",
				children: a
			}) : /* @__PURE__ */ J(T, {
				type: "link",
				size: "small",
				className: "ding-admin-row-edit-link",
				style: {
					padding: 0,
					height: "auto",
					textAlign: "inherit"
				},
				onClick: () => t.openEditModal(n.id),
				children: a
			});
		}
	}, ...r];
}
function Ti({ resource: e, title: t, pathPrefix: n, newPath: r, editMode: i = "page", formChildren: o, actions: s, rowActions: p, headerExtra: m, bulkActions: h, bulkDelete: g = !0, bulkActionsEnabled: _ = !0, permissions: v, queryState: y, queryActions: b }) {
	let x = _n(), C = Nt(), { message: w, modal: D } = S.useApp(), { labels: O, t: k } = Z(), { token: A } = K.useToken(), { columns: ee, sortOrders: j, sortPriorities: M } = mr(), N = u(null), [P, F] = d(), [I, L] = d(!1), [R, z] = d([]), [B, ne] = d(0), [re, ie] = d(() => /* @__PURE__ */ new Set()), [V, U] = d(!1), ae = r ?? `${n}/new`, oe = Wt(C, v, "add"), ce = Wt(C, v, "change"), le = Wt(C, v, "delete"), W = ce && (i === "page" || i === "both") && s?.edit !== !1, ue = ce && (i === "modal" || i === "both") && s?.quickEdit !== !1, de = le && s?.delete !== !1, fe = W || ue || de || p, he = a(() => {
		ie(/* @__PURE__ */ new Set());
	}, []), ge = l(() => {
		if (!_) return [];
		let t = [];
		return g && le && t.push({
			key: "__delete",
			label: O.deleteSelected,
			confirm: (e) => k("confirmDeleteSelected", { count: e.length }),
			execute: async (t, { reload: n, clearSelection: r }) => {
				let { done: i, failed: a, firstError: o } = await mi(t, (t) => x.delete(e, t));
				if (r(), n(), a === 0) {
					w.success(k("deletedCount", { count: i }));
					return;
				}
				let s = o instanceof Error ? o.message : O.deleteFailed;
				i === 0 ? w.error(s) : w.warning(k("deletedPartial", {
					done: i,
					failed: a,
					detail: s
				}));
			}
		}), [...t, ...h ?? []];
	}, [
		_,
		g,
		le,
		h,
		x,
		e,
		w,
		O,
		k
	]), _e = ge.length > 0, ve = re.size;
	c(() => {
		let e = N.current;
		if (!e) return;
		let t = e.closest(".ding-admin-scroll");
		t?.classList.add("ding-admin-resource-list-scroll");
		let n = () => {
			if (e.clientHeight <= 0) return;
			let t = e.querySelector(".ding-admin-resource-list-pagination"), n = e.querySelector(".ant-table-header"), r = t?.offsetHeight ?? 0, i = t ? parseFloat(getComputedStyle(t).marginTop) + parseFloat(getComputedStyle(t).marginBottom) : 0, a = n?.offsetHeight ?? 0, o = e.querySelector(".ant-table-body"), s = o && o.scrollWidth > o.clientWidth ? o.offsetHeight - o.clientHeight : 0, c = Math.max(120, Math.floor(e.clientHeight - a - r - i - s - 8));
			F((e) => e === c ? e : c);
		};
		n();
		let r = new ResizeObserver(() => n());
		return r.observe(e), window.addEventListener("resize", n), () => {
			t?.classList.remove("ding-admin-resource-list-scroll"), r.disconnect(), window.removeEventListener("resize", n);
		};
	}, [
		_e,
		ve,
		B,
		I
	]);
	let ye = R.length > 0 && R.every((e) => re.has(e.id)), be = B > 0 && ve >= B, xe = l(() => R.filter((e) => re.has(e.id)).map((e) => e.id), [R, re]), Se = a((e) => {
		ie((t) => {
			let n = new Set(t), r = R.map((e) => e.id);
			for (let t of r) e.includes(t) || n.delete(t);
			for (let t of e) n.add(t);
			return n;
		});
	}, [R]), Ce = a(async () => {
		if (!(B <= 0)) {
			U(!0);
			try {
				let t = y.sort.length === 0 ? void 0 : y.sort.length === 1 ? y.sort[0] : y.sort, n = await x.getList(e, {
					pagination: {
						page: 1,
						perPage: B
					},
					sort: t,
					filter: y.filter
				});
				ie(new Set(n.data.map((e) => e.id)));
			} catch (e) {
				w.error(e instanceof Error ? e.message : O.loadFailed);
			} finally {
				U(!1);
			}
		}
	}, [
		x,
		e,
		B,
		y.sort,
		y.filter,
		w,
		O
	]), we = a((e) => {
		let t = (e) => {
			let t = e?.columnKey ?? e?.field;
			return t == null ? null : String(Array.isArray(t) ? t[0] : t);
		};
		if (Array.isArray(e)) {
			let n = e.find((e) => e?.order);
			if (n) {
				let e = t(n);
				e && b.toggleSort(e);
				return;
			}
			y.sort.length > 0 && b.setSort([]);
			return;
		}
		let n = t(e);
		if (n && !Array.isArray(e) && e.order) {
			b.toggleSort(n);
			return;
		}
		!e?.order && y.sort.length > 0 && b.setSort([]);
	}, [b, y.sort.length]), Te = l(() => {
		let e = y.sort.length === 0 ? void 0 : y.sort.length === 1 ? y.sort[0] : y.sort;
		return {
			pagination: {
				page: y.page,
				perPage: y.perPage
			},
			sort: e,
			filter: y.filter
		};
	}, [y]), X = a(async (t) => {
		L(!0);
		try {
			let n = await x.getList(e, {
				...Te,
				signal: t
			});
			if (t?.aborted) return;
			z(n.data), ne(n.total);
		} catch (e) {
			xn(e) || w.error(e instanceof Error ? e.message : O.loadFailed);
		} finally {
			t?.aborted || L(!1);
		}
	}, [
		x,
		e,
		Te,
		w,
		O
	]);
	ci((e) => X(e), [X]);
	let Ee = l(() => ({
		reload: () => void X(),
		clearSelection: he
	}), [X, he]), De = a(async (e, t) => {
		if (e.confirm) {
			let n = typeof e.confirm == "function" ? await e.confirm(t, Ee) : e.confirm;
			if (n === !1 || !await new Promise((t) => {
				D.confirm({
					title: n,
					okType: e.key === "__delete" ? "danger" : "primary",
					onOk: () => t(!0),
					onCancel: () => t(!1)
				});
			})) return;
		}
		U(!0);
		try {
			await e.execute(t, Ee);
		} catch (e) {
			w.error(e instanceof Error ? e.message : O.actionFailed);
		} finally {
			U(!1);
		}
	}, [
		Ee,
		D,
		w,
		O
	]), Oe = a(async (t) => {
		if (le && await new Promise((e) => {
			D.confirm({
				title: O.confirmDeleteOne,
				okType: "danger",
				onOk: () => e(!0),
				onCancel: () => e(!1)
			});
		})) try {
			await x.delete(e, t.id), w.success(O.deleted), X();
		} catch (e) {
			w.error(e instanceof Error ? e.message : O.deleteFailed);
		}
	}, [
		le,
		x,
		e,
		X,
		w,
		D,
		O
	]), ke = l(() => {
		let e = ee.map((e) => {
			let t = e.buildColumn();
			if (e.sortable) {
				let n = j.get(e.source), r = M.get(e.source), i = n === "ASC" ? "ascend" : n === "DESC" ? "descend" : void 0, a = i == null ? void 0 : /* @__PURE__ */ Y("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 2,
						marginInlineStart: 4,
						color: "var(--ant-color-primary)"
					},
					children: [r == null ? null : /* @__PURE__ */ J("span", {
						style: {
							fontSize: 11,
							fontWeight: 600,
							lineHeight: 1,
							minWidth: 10,
							textAlign: "center"
						},
						children: r
					}), J(i === "ascend" ? me : pe, { style: { fontSize: 11 } })]
				});
				return {
					...t,
					sorter: !0,
					sortOrder: i,
					...a ? { sortIcon: () => a } : {}
				};
			}
			return t;
		});
		if (!fe) return wi(e, {
			showEdit: W,
			showQuickEdit: ue,
			pathPrefix: n,
			openEditModal: b.openEditModal
		});
		let t = {
			reload: () => void X(),
			openEditModal: b.openEditModal
		}, r = {
			title: O.actions,
			key: "__actions",
			width: i === "both" ? 200 : 160,
			render: (e, r) => /* @__PURE__ */ Y(H, {
				size: "small",
				wrap: !0,
				children: [
					W ? /* @__PURE__ */ J(f, {
						to: `${n}/${String(r.id)}`,
						children: O.edit
					}) : null,
					ue ? /* @__PURE__ */ J(T, {
						type: "link",
						size: "small",
						style: { padding: 0 },
						onClick: () => b.openEditModal(r.id),
						children: i === "both" ? O.quickEdit : O.edit
					}) : null,
					de ? /* @__PURE__ */ J(T, {
						type: "link",
						danger: !0,
						size: "small",
						onClick: () => void Oe(r),
						style: { padding: 0 },
						children: O.delete
					}) : null,
					p?.(r, t)
				]
			})
		};
		return wi([...e, r], {
			showEdit: W,
			showQuickEdit: ue,
			pathPrefix: n,
			openEditModal: b.openEditModal
		});
	}, [
		ee,
		fe,
		W,
		ue,
		de,
		i,
		n,
		Oe,
		j,
		M,
		b,
		p,
		X,
		O
	]), Ae = a((e, t) => {
		if (t !== y.perPage) {
			b.setPerPage(t);
			return;
		}
		e !== y.page && b.setPage(e);
	}, [
		b,
		y.page,
		y.perPage
	]), je = o && (y.createModal || y.editId != null) && (i === "modal" || i === "both");
	return /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ Y(E, {
		title: /* @__PURE__ */ J(G.Title, {
			level: 5,
			style: { margin: 0 },
			children: t
		}),
		extra: m || oe ? /* @__PURE__ */ Y(H, { children: [m, oe ? i === "modal" || i === "both" ? /* @__PURE__ */ Y(q, { children: [i === "both" ? /* @__PURE__ */ J(f, {
			to: ae,
			children: /* @__PURE__ */ J(T, { children: O.newPage })
		}) : null, /* @__PURE__ */ J(T, {
			type: "primary",
			onClick: () => b.openCreateModal(),
			children: O.new
		})] }) : /* @__PURE__ */ J(f, {
			to: ae,
			children: /* @__PURE__ */ J(T, {
				type: "primary",
				children: O.new
			})
		}) : null] }) : null,
		children: [_e ? /* @__PURE__ */ J(pi, {
			selectedCount: ve,
			total: B,
			allPageSelected: ye,
			allMatchingSelected: be,
			onSelectAllMatching: () => void Ce(),
			onClearSelection: he,
			actions: ge,
			onExecute: De,
			selectedIds: [...re],
			running: V || I
		}) : null, /* @__PURE__ */ Y("div", {
			ref: N,
			className: "ding-admin-resource-list-table",
			style: {
				"--ding-scroll-thumb": A.colorTextQuaternary,
				"--ding-scroll-thumb-hover": A.colorTextTertiary
			},
			children: [/* @__PURE__ */ J(se, {
				rowKey: "id",
				loading: I,
				columns: ke,
				dataSource: R,
				scroll: {
					x: "max-content",
					...P ? { y: P } : {}
				},
				rowSelection: _e ? {
					selectedRowKeys: xe,
					onChange: Se,
					preserveSelectedRowKeys: !0
				} : void 0,
				pagination: !1,
				onChange: (e, t, n) => {
					we(n);
				}
			}), /* @__PURE__ */ J("div", {
				className: "ding-admin-resource-list-pagination",
				children: /* @__PURE__ */ J(te, {
					current: y.page,
					pageSize: y.perPage,
					total: B,
					showSizeChanger: !0,
					onChange: Ae
				})
			})]
		})]
	}), je ? /* @__PURE__ */ J(fi, {
		resource: e,
		editId: y.createModal ? "new" : y.editId,
		onClose: () => {
			b.closeModal(), X();
		},
		children: o
	}) : null] });
}
function Ei({ resource: e, title: t, pathPrefix: n, newPath: r, staticFilter: i, textFilterDebounceMs: o, editMode: c = "page", syncQueryParams: u = !0, children: d, formChildren: f, actions: p, rowActions: m, headerExtra: h, bulkActions: g, bulkDelete: v, bulkActionsEnabled: y, permissions: b }) {
	let [x, S] = bi(i), { pathname: C } = _(), w = l(() => {
		if (!u) return i ?? {};
		let e = {};
		for (let [t, n] of Object.entries(x.filter)) i && t in i || (e[t] = n);
		return e;
	}, [
		x.filter,
		i,
		u
	]), T = a((e) => {
		u && (ht(C, vt({
			...w,
			...e
		})), S.patchFilters(e));
	}, [
		u,
		S,
		w,
		C
	]), E = a((e, t) => T({ [e]: t }), [T]), D = a(() => {
		u && (ht(C, {}), S.setFilters({}));
	}, [
		u,
		S,
		C
	]);
	s(() => {
		if (!u) return;
		if (Object.keys(vt(w)).length > 0) {
			ht(C, vt(w));
			return;
		}
		let e = mt(C);
		e && Object.keys(vt(e)).length > 0 && S.setFilters(vt(e));
	}, [u, C]), s(() => {
		if (u) return () => gt(C);
	}, [u, C]);
	let O = l(() => ({
		filterValues: w,
		setFilterValue: E
	}), [w, E]);
	return /* @__PURE__ */ J(xi.Provider, {
		value: O,
		children: /* @__PURE__ */ J(Sr, {
			values: w,
			setFilterValue: E,
			setFilterValues: T,
			clearFilters: D,
			textFilterDebounceMs: o,
			children: /* @__PURE__ */ J(pr, {
				toggleSort: S.toggleSort,
				sort: x.sort,
				children: /* @__PURE__ */ Y("div", {
					className: "ding-admin-resource-list-root",
					children: [d, /* @__PURE__ */ J(Ti, {
						resource: e,
						title: t,
						pathPrefix: n,
						newPath: r,
						editMode: c,
						formChildren: f,
						actions: p,
						rowActions: m,
						headerExtra: h,
						bulkActions: g,
						bulkDelete: v,
						bulkActionsEnabled: y,
						permissions: b,
						queryState: x,
						queryActions: S
					})]
				})
			})
		})
	});
}
//#endregion
//#region src/crud/FilterBar.tsx
function Di() {
	let e = Cr(), { labels: t } = Z();
	if (!e || e.filters.length === 0) return null;
	let n = Object.values(e.values).some(_t);
	return /* @__PURE__ */ Y(H, {
		wrap: !0,
		size: "middle",
		style: { marginBottom: 16 },
		align: "end",
		children: [e.filters.map((t) => /* @__PURE__ */ Y(H, {
			orientation: "vertical",
			size: 2,
			children: [t.label ? /* @__PURE__ */ J(G.Text, {
				type: "secondary",
				style: { fontSize: 12 },
				children: t.label
			}) : null, t.render({
				value: e.values[t.source],
				onChange: (n) => e.setFilterValue(t.source, n)
			})]
		}, t.key)), n ? /* @__PURE__ */ J(T, {
			type: "link",
			onClick: e.clearFilters,
			style: { paddingInline: 0 },
			children: t.clearFilters
		}) : null]
	});
}
function Oi({ children: e }) {
	return /* @__PURE__ */ Y(q, { children: [e, /* @__PURE__ */ J(Di, {})] });
}
//#endregion
//#region src/crud/ResourceForm.tsx
function ki({ resource: e, title: t, listPath: n, children: r, defaultValues: i, onSaved: a, stayOnPage: o, permissions: c, readOnly: l }) {
	let { labels: u, t: d } = Z(), p = Ze(), { id: m } = y(), h = m === "new" || !m, g = Nt(), _ = v();
	s(() => {
		c && (Wt(g, c, h ? "add" : "change") || _(n, { replace: !0 }));
	}, [
		c,
		h,
		g,
		_,
		n
	]);
	let b = c ? Wt(g, c, h ? "add" : "change") : !0;
	return /* @__PURE__ */ J(E, {
		title: /* @__PURE__ */ Y(H, { children: [/* @__PURE__ */ J(W, {
			title: d("backTo", { title: t }),
			children: /* @__PURE__ */ J(f, {
				to: n,
				"aria-label": d("backTo", { title: t }),
				children: /* @__PURE__ */ J(T, {
					type: "text",
					icon: J(p ? fe : de, {})
				})
			})
		}), /* @__PURE__ */ J(w, { items: [{ title: /* @__PURE__ */ J(f, {
			to: n,
			children: t
		}) }, { title: h ? u.new : u.edit }] })] }),
		children: /* @__PURE__ */ J(di, {
			resource: e,
			id: m,
			defaultValues: i,
			canSave: b,
			cancelHref: n,
			readOnly: l,
			onCancel: () => _(n),
			onSuccess: (e) => {
				a?.(e), o || _(n);
			},
			children: r
		})
	});
}
//#endregion
//#region src/crud/HiddenSources.tsx
var Ai = t(/* @__PURE__ */ new Set());
function ji(e, t, n) {
	return !!t || n.has(e);
}
function Mi() {
	return o(Ai);
}
function Ni({ sources: e, children: t }) {
	let n = l(() => e instanceof Set ? e : new Set(e), [e]);
	return n.size === 0 ? t : /* @__PURE__ */ J(Ai.Provider, {
		value: n,
		children: t
	});
}
//#endregion
//#region src/crud/utils/nestedFieldPath.ts
function Pi(e, t, n) {
	return `${e}.${t}.${n}`;
}
//#endregion
//#region src/crud/InlineFormSet.tsx
function Fi(e, t) {
	let n = {};
	for (let r of e) Xr(n, r, (t ? Yr(t, r) : void 0) ?? null);
	return n;
}
function Ii(e, t, n) {
	let { control: r } = Pe(), { fields: i, append: a, remove: o } = Me({
		control: r,
		name: e,
		keyName: "rowKey"
	});
	return {
		fields: i,
		remove: o,
		appendEmpty: () => a(Fi(t, n))
	};
}
function Li({ field: e, label: t, payloadKey: n, transformRows: r, columns: i, defaultRow: a }) {
	let { labels: o } = Z(), s = l(() => i.map((e) => e.source), [i]), { fields: c, remove: u, appendEmpty: d } = Ii(e, s, a), f = !!Dr()?.disabled;
	Pr(e), zr(e, s, n, r);
	let p = l(() => i.map((t) => ({
		title: t.label ?? t.source,
		key: t.source,
		width: t.width,
		onHeaderCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		onCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		render: (n, r, i) => t.cell({
			name: Pi(e, i, t.source),
			index: i,
			field: e
		})
	})), [i, e]);
	return /* @__PURE__ */ Y("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ J(G.Title, {
				level: 5,
				children: t ?? o.relatedItems
			}),
			/* @__PURE__ */ J(se, {
				size: "small",
				pagination: !1,
				scroll: { x: "max-content" },
				dataSource: c.map((e) => ({
					...e,
					key: e.rowKey
				})),
				columns: f ? p : [...p, {
					title: "",
					key: "__remove",
					width: 80,
					render: (e, t, n) => /* @__PURE__ */ J(T, {
						type: "link",
						danger: !0,
						size: "small",
						onClick: () => u(n),
						children: o.remove
					})
				}]
			}),
			f ? null : /* @__PURE__ */ J(T, {
				type: "dashed",
				style: { marginTop: 8 },
				onClick: d,
				children: o.addRow
			})
		]
	});
}
function Ri({ field: e, label: t, payloadKey: n, transformRows: r, sources: i, renderRow: a, getCardTitle: o, footer: s, defaultRow: c }) {
	let { labels: l, t: u } = Z(), { fields: d, remove: f, appendEmpty: p } = Ii(e, i, c), m = !!Dr()?.disabled;
	return Pr(e), zr(e, i, n, r), /* @__PURE__ */ Y("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ J(G.Title, {
				level: 5,
				children: t ?? l.relatedItems
			}),
			/* @__PURE__ */ J(H, {
				orientation: "vertical",
				size: "middle",
				style: { width: "100%" },
				children: d.map((t, n) => {
					let r = {
						field: e,
						index: n,
						name: (t) => Pi(e, n, t)
					};
					return /* @__PURE__ */ J(E, {
						size: "small",
						title: o?.(r) ?? u("itemNumber", { number: n + 1 }),
						extra: m ? null : /* @__PURE__ */ J(T, {
							type: "link",
							danger: !0,
							size: "small",
							onClick: () => f(n),
							children: l.remove
						}),
						children: a(r)
					}, t.rowKey);
				})
			}),
			m ? null : /* @__PURE__ */ J(T, {
				type: "dashed",
				style: { marginTop: 8 },
				onClick: p,
				children: l.addItem
			}),
			s
		]
	});
}
//#endregion
//#region src/crud/utils/formSectionErrors.ts
function zi(e, t, n) {
	for (let r of e) if (t(r, n).invalid) return !0;
	return !1;
}
function Bi(e) {
	let t = u([]);
	for (; t.current.length < e;) t.current.push({ current: /* @__PURE__ */ new Set() });
	return t.current.length > e && (t.current.length = e), t.current;
}
function Vi(e, t) {
	let { control: n, getFieldState: r, setFocus: i } = Pe(), a = Fe({ control: n }), o = u(0), c = u(0);
	s(() => {
		if (a.submitCount === 0) return;
		let n = Object.keys(a.errors).length, s = a.submitCount !== o.current, l = !s && n > 0 && c.current === 0;
		if (o.current = a.submitCount, c.current = n, !s && !l || n === 0) return;
		let u = e.findIndex((e) => zi(e.current, r, a));
		if (u < 0) return;
		t(u);
		let d = [...e[u].current].find((e) => r(e, a).invalid);
		d && requestAnimationFrame(() => {
			i(d);
		});
	}, [
		t,
		a,
		a.errors,
		a.submitCount,
		r,
		e,
		i
	]);
}
//#endregion
//#region src/crud/FormTabs.tsx
function Hi(e) {
	return null;
}
function Ui(e) {
	return i(e) && e.type === Hi;
}
function Wi({ children: t, defaultActiveKey: n, activeKey: r, onChange: i, ...o }) {
	let { token: s } = K.useToken(), c = l(() => e.toArray(t).filter(Ui).map((e, t) => ({
		key: e.key ?? String(t),
		label: e.props.label,
		disabled: e.props.disabled,
		children: e.props.children
	})), [t]), u = Bi(c.length), f = r !== void 0, [p, m] = d(() => n ?? c[0]?.key ?? "0"), h = f ? r : p, g = a((e) => {
		f || m(e), i?.(e);
	}, [f, i]);
	Vi(u, a((e) => {
		let t = c[e]?.key;
		t != null && g(t);
	}, [g, c]));
	let { control: _, getFieldState: v } = Pe(), y = Fe({ control: _ });
	return /* @__PURE__ */ J(ce, {
		destroyOnHidden: !1,
		items: l(() => c.map((e, t) => {
			let n = zi(u[t].current, v, y);
			return {
				key: e.key,
				label: n ? /* @__PURE__ */ J("span", {
					style: { color: s.colorError },
					children: e.label
				}) : e.label,
				disabled: e.disabled,
				children: /* @__PURE__ */ J(kr, {
					sourcesRef: u[t],
					children: e.children
				})
			};
		}), [
			y,
			v,
			u,
			c,
			s.colorError
		]),
		activeKey: h,
		onChange: g,
		...o
	});
}
//#endregion
//#region src/crud/FormSteps.tsx
function Gi(e) {
	return null;
}
function Ki(e) {
	return i(e) && e.type === Gi;
}
function qi({ children: t, initialStep: n = 0, showNavigation: r = !0, allowStepSelect: i = !1, stepsStyle: o, navigationStyle: s, size: c, direction: u, type: f, status: p }) {
	let { labels: m } = Z(), h = l(() => e.toArray(t).filter(Ki), [t]), g = Bi(h.length), [_, v] = d(n), y = h.length - 1;
	Vi(g, v);
	let { control: b, getFieldState: x } = Pe(), S = Fe({ control: b }), C = l(() => h.map((e, t) => {
		let n = zi(g[t].current, x, S);
		return {
			title: e.props.title,
			description: e.props.description,
			status: n ? "error" : void 0
		};
	}), [
		S,
		x,
		g,
		h
	]), w = a((e) => {
		v(e);
	}, []);
	return /* @__PURE__ */ Y(q, { children: [
		/* @__PURE__ */ J(ae, {
			current: _,
			items: C,
			style: {
				marginBottom: 24,
				...o
			},
			onChange: i ? w : void 0,
			size: c,
			direction: u,
			type: f,
			status: p
		}),
		h.map((e, t) => /* @__PURE__ */ J("div", {
			style: { display: _ === t ? void 0 : "none" },
			children: /* @__PURE__ */ J(kr, {
				sourcesRef: g[t],
				children: e.props.children
			})
		}, e.key ?? String(t))),
		r && h.length > 1 ? /* @__PURE__ */ Y(H, {
			style: {
				marginTop: 16,
				...s
			},
			children: [/* @__PURE__ */ J(T, {
				disabled: _ === 0,
				onClick: () => v((e) => e - 1),
				children: m.previous
			}), /* @__PURE__ */ J(T, {
				type: "primary",
				disabled: _ === y,
				onClick: () => v((e) => e + 1),
				children: m.next
			})]
		}) : null
	] });
}
//#endregion
//#region src/crud/utils/shouldRegisterSourceInPayload.ts
function Ji(e, t) {
	return t == null || t === e;
}
//#endregion
//#region src/crud/fields/FieldWrapper.tsx
function $({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, children: s }) {
	let c = t ?? e, l = Ji(e, t), u = ji(e, o, Mi()), { control: d } = Pe(), f = Dr(), p = a ? void 0 : n ?? e, m = n ?? e, { t: h } = Z();
	return Pr(e, l), Fr(e, l), u ? /* @__PURE__ */ J(Ae, {
		name: c,
		control: d,
		render: () => /* @__PURE__ */ J(q, {})
	}) : /* @__PURE__ */ J(Ae, {
		name: c,
		control: d,
		rules: {
			required: r ? h("fieldRequired", { field: String(m) }) : !1,
			...i
		},
		render: ({ field: e, fieldState: t }) => /* @__PURE__ */ J(M.Item, {
			label: p,
			validateStatus: t.error ? "error" : void 0,
			help: t.error?.message,
			required: r && !a,
			style: a ? { marginBottom: 0 } : void 0,
			children: s({
				value: e.value,
				onChange: e.onChange,
				onBlur: e.onBlur,
				disabled: f?.disabled,
				name: c
			})
		})
	});
}
//#endregion
//#region src/crud/fields/TextField.tsx
function Yi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(F, {
			value: e,
			onChange: (e) => t(e.target.value),
			onBlur: n,
			placeholder: a,
			disabled: r,
			style: o
		})
	});
}
//#endregion
//#region src/crud/fields/TextAreaField.tsx
function Xi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c, rows: l = 4, maxLength: u, showCount: d, autoSize: f }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(F.TextArea, {
			value: e,
			onChange: (e) => t(e.target.value),
			onBlur: n,
			placeholder: a,
			disabled: r,
			style: o,
			rows: f ? void 0 : l,
			maxLength: u,
			showCount: d,
			autoSize: f
		})
	});
}
//#endregion
//#region src/crud/fields/NumberField.tsx
function Zi({ source: e, name: t, label: n, required: r, rules: i, min: a, max: o, step: s, inputStyle: c, hideLabel: l, hidden: u }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: l,
		hidden: u,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(I, {
			value: e,
			onChange: (e) => t(e),
			onBlur: n,
			min: a,
			max: o,
			step: s,
			disabled: r,
			style: {
				width: "100%",
				...c
			}
		})
	});
}
//#endregion
//#region src/crud/fields/BooleanField.tsx
function Qi({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, disabled: s }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(oe, {
			checked: !!e,
			onChange: t,
			disabled: n || s
		})
	});
}
//#endregion
//#region src/crud/utils/parseDayjsValue.ts
var $i = /* @__PURE__ */ Ke((/* @__PURE__ */ We(((e, t) => {
	(function(n, r) {
		typeof e == "object" && t !== void 0 ? t.exports = r() : typeof define == "function" && define.amd ? define(r) : (n = typeof globalThis < "u" ? globalThis : n || self).dayjs_plugin_customParseFormat = r();
	})(e, (function() {
		var e = {
			LTS: "h:mm:ss A",
			LT: "h:mm A",
			L: "MM/DD/YYYY",
			LL: "MMMM D, YYYY",
			LLL: "MMMM D, YYYY h:mm A",
			LLLL: "dddd, MMMM D, YYYY h:mm A"
		}, t = /(\[[^[]*\])|([-_:/.,()\s]+)|(A|a|Q|YYYY|YY?|ww?|MM?M?M?|Do|DD?|hh?|HH?|mm?|ss?|S{1,3}|z|ZZ?)/g, n = /\d/, r = /\d\d/, i = /\d\d?/, a = /\d*[^-_:/,()\s\d]+/, o = {}, s = function(e) {
			return (e = +e) + (e > 68 ? 1900 : 2e3);
		}, c = function(e) {
			return function(t) {
				this[e] = +t;
			};
		}, l = [/[+-]\d\d:?(\d\d)?|Z/, function(e) {
			(this.zone ||= {}).offset = function(e) {
				if (!e || e === "Z") return 0;
				var t = e.match(/([+-]|\d\d)/g), n = 60 * t[1] + (+t[2] || 0);
				return n === 0 ? 0 : t[0] === "+" ? -n : n;
			}(e);
		}], u = function(e) {
			var t = o[e];
			return t && (t.indexOf ? t : t.s.concat(t.f));
		}, d = function(e, t) {
			var n, r = o.meridiem;
			if (r) {
				for (var i = 1; i <= 24; i += 1) if (e.indexOf(r(i, 0, t)) > -1) {
					n = i > 12;
					break;
				}
			} else n = e === (t ? "pm" : "PM");
			return n;
		}, f = {
			A: [a, function(e) {
				this.afternoon = d(e, !1);
			}],
			a: [a, function(e) {
				this.afternoon = d(e, !0);
			}],
			Q: [n, function(e) {
				this.month = 3 * (e - 1) + 1;
			}],
			S: [n, function(e) {
				this.milliseconds = 100 * e;
			}],
			SS: [r, function(e) {
				this.milliseconds = 10 * e;
			}],
			SSS: [/\d{3}/, function(e) {
				this.milliseconds = +e;
			}],
			s: [i, c("seconds")],
			ss: [i, c("seconds")],
			m: [i, c("minutes")],
			mm: [i, c("minutes")],
			H: [i, c("hours")],
			h: [i, c("hours")],
			HH: [i, c("hours")],
			hh: [i, c("hours")],
			D: [i, c("day")],
			DD: [r, c("day")],
			Do: [a, function(e) {
				var t = o.ordinal, n = e.match(/\d+/);
				if (this.day = n[0], t) for (var r = 1; r <= 31; r += 1) t(r).replace(/\[|\]/g, "") === e && (this.day = r);
			}],
			w: [i, c("week")],
			ww: [r, c("week")],
			M: [i, c("month")],
			MM: [r, c("month")],
			MMM: [a, function(e) {
				var t = u("months"), n = (u("monthsShort") || t.map((function(e) {
					return e.slice(0, 3);
				}))).indexOf(e) + 1;
				if (n < 1) throw Error();
				this.month = n % 12 || n;
			}],
			MMMM: [a, function(e) {
				var t = u("months").indexOf(e) + 1;
				if (t < 1) throw Error();
				this.month = t % 12 || t;
			}],
			Y: [/[+-]?\d+/, c("year")],
			YY: [r, function(e) {
				this.year = s(e);
			}],
			YYYY: [/\d{4}/, c("year")],
			Z: l,
			ZZ: l
		};
		function p(n) {
			for (var r = n, i = o && o.formats, a = (n = r.replace(/(\[[^\]]+])|(LTS?|l{1,4}|L{1,4})/g, (function(t, n, r) {
				var a = r && r.toUpperCase();
				return n || i[r] || e[r] || i[a].replace(/(\[[^\]]+])|(MMMM|MM|DD|dddd)/g, (function(e, t, n) {
					return t || n.slice(1);
				}));
			}))).match(t), s = a.length, c = 0; c < s; c += 1) {
				var l = a[c], u = f[l], d = u && u[0], p = u && u[1];
				a[c] = p ? {
					regex: d,
					parser: p
				} : l.replace(/^\[|\]$/g, "");
			}
			return function(e) {
				for (var t = {}, n = 0, r = 0; n < s; n += 1) {
					var i = a[n];
					if (typeof i == "string") r += i.length;
					else {
						var o = i.regex, c = i.parser, l = e.slice(r), u = o.exec(l)[0];
						c.call(t, u), e = e.replace(u, "");
					}
				}
				return function(e) {
					var t = e.afternoon;
					if (t !== void 0) {
						var n = e.hours;
						t ? n < 12 && (e.hours += 12) : n === 12 && (e.hours = 0), delete e.afternoon;
					}
				}(t), t;
			};
		}
		return function(e, t, n) {
			n.p.customParseFormat = !0, e && e.parseTwoDigitYear && (s = e.parseTwoDigitYear);
			var r = t.prototype, i = r.parse;
			r.parse = function(e) {
				var t = e.date, r = e.utc, a = e.args;
				this.$u = r;
				var s = a[1];
				if (typeof s == "string") {
					var c = !0 === a[2], l = !0 === a[3], u = c || l, d = a[2];
					l && (d = a[2]), o = this.$locale(), !c && d && (o = n.Ls[d]), this.$d = function(e, t, n, r) {
						try {
							if (["x", "X"].indexOf(t) > -1) return /* @__PURE__ */ new Date((t === "X" ? 1e3 : 1) * e);
							var i = p(t)(e), a = i.year, o = i.month, s = i.day, c = i.hours, l = i.minutes, u = i.seconds, d = i.milliseconds, f = i.zone, m = i.week, h = /* @__PURE__ */ new Date(), g = s || (a || o ? 1 : h.getDate()), _ = a || h.getFullYear(), v = 0;
							a && !o || (v = o > 0 ? o - 1 : h.getMonth());
							var y, b = c || 0, x = l || 0, S = u || 0, C = d || 0;
							return f ? new Date(Date.UTC(_, v, g, b, x, S, C + 60 * f.offset * 1e3)) : n ? new Date(Date.UTC(_, v, g, b, x, S, C)) : (y = new Date(_, v, g, b, x, S, C), m && (y = r(y).week(m).toDate()), y);
						} catch {
							return /* @__PURE__ */ new Date("");
						}
					}(t, s, r, n), this.init(), d && !0 !== d && (this.$L = this.locale(d).$L), u && t != this.format(s) && (this.$d = /* @__PURE__ */ new Date("")), o = {};
				} else if (s instanceof Array) for (var f = s.length, m = 1; m <= f; m += 1) {
					a[1] = s[m - 1];
					var h = n.apply(this, a);
					if (h.isValid()) {
						this.$d = h.$d, this.$L = h.$L, this.init();
						break;
					}
					m === f && (this.$d = /* @__PURE__ */ new Date(""));
				}
				else i.call(this, e);
			};
		};
	}));
})))(), 1);
Le.extend($i.default);
function ea(e, t) {
	if (e == null || e === "") return null;
	if (Le.isDayjs(e)) return e;
	let n = Le(String(e), t, !0);
	return n.isValid() ? n : Le(String(e)).isValid() ? Le(String(e)) : null;
}
//#endregion
//#region src/crud/fields/DateField.tsx
var ta = "YYYY-MM-DD", na = `${ta} HH:mm:ss`, ra = [
	ta,
	na,
	"YYYY-MM-DDTHH:mm:ss",
	"YYYY-MM-DDTHH:mm:ssZ"
];
function ia({ source: e, name: t, label: n, required: r, rules: i, showTime: a, hideLabel: o, hidden: s }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: o,
		hidden: s,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(k, {
			value: ea(e, a ? [...ra, na] : ra),
			onChange: (e) => t(e ? e.format(a ? na : ta) : null),
			onBlur: n,
			showTime: a,
			disabled: r,
			format: a ? na : ta,
			style: { width: "100%" }
		})
	});
}
//#endregion
//#region src/crud/fields/DateTimeField.tsx
function aa(e) {
	return /* @__PURE__ */ J(ia, {
		showTime: !0,
		...e
	});
}
//#endregion
//#region src/crud/fields/TimeField.tsx
var oa = "HH:mm:ss", sa = [
	oa,
	"HH:mm",
	"H:mm:ss",
	"H:mm"
];
function ca({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, format: s = oa }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(le, {
			value: ea(e, sa),
			onChange: (e) => t(e ? e.format(s) : null),
			onBlur: n,
			disabled: r,
			format: s,
			style: { width: "100%" }
		})
	});
}
//#endregion
//#region src/crud/fields/SelectField.tsx
function la({ source: e, name: t, label: n, required: r, rules: i, choices: a, mode: o, hideLabel: s, hidden: c }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(V, {
			value: e,
			onChange: (e) => t(e ?? null),
			options: a,
			mode: o,
			allowClear: !0,
			disabled: n,
			style: { width: "100%" }
		})
	});
}
//#endregion
//#region src/crud/fields/PasswordField.tsx
function ua({ source: e, name: t, label: n, required: r, rules: i, autoComplete: a, hideLabel: o, hidden: s }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: o,
		hidden: s,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(F.Password, {
			value: e,
			onChange: (e) => t(e.target.value),
			onBlur: n,
			disabled: r,
			autoComplete: a
		})
	});
}
function da({ source: e, name: t, label: n, required: r, rules: i, confirmSource: a, confirmLabel: o, autoComplete: s = "new-password", hideLabel: c, hidden: l }) {
	let u = Ie({
		name: t ?? e,
		disabled: !a
	}), { labels: d } = Z();
	return a ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(ua, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		autoComplete: s,
		hideLabel: c,
		hidden: l
	}), /* @__PURE__ */ J(ua, {
		source: a,
		label: o ?? d.confirmPassword,
		required: r,
		autoComplete: s,
		hideLabel: c,
		rules: { validate: (e) => !u || e === u || d.passwordsDoNotMatch },
		hidden: l
	})] }) : /* @__PURE__ */ J(ua, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		autoComplete: s,
		hideLabel: c,
		hidden: l
	});
}
//#endregion
//#region src/crud/utils/choiceSelectionUtils.ts
function fa(e, t) {
	return typeof e == "object" && !!e && !Array.isArray(e) && t in e;
}
function pa(e, t) {
	if (!(e == null || e === "")) {
		if (fa(e, t)) {
			let n = e[t];
			return typeof n == "string" || typeof n == "number" ? n : void 0;
		}
		if (typeof e == "string" || typeof e == "number") return e;
	}
}
function ma(e, t) {
	return Array.isArray(e) ? e.map((e) => pa(e, t)).filter((e) => e != null) : [];
}
function ha(e, t) {
	return e == null ? [] : (Array.isArray(e) ? e : [e]).filter((e) => e != null && e !== "").map((e) => fa(e, t) ? e[t] : e);
}
function ga(e, t, n) {
	let r = [];
	if (t != null && (Array.isArray(t) ? r.push(...t.filter((e) => fa(e, n))) : fa(t, n) && r.push(t)), e == null) return r;
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) fa(e, n) && r.push(e);
	return r;
}
function _a(e, t) {
	return typeof t == "function" ? t(e) : String(e[t] ?? "");
}
function va(e, t, n) {
	return e.map((e) => ({
		label: _a(e, t),
		value: e[n],
		record: e
	}));
}
function ya(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.value, t);
	for (let e of t) n.set(e.value, e);
	return Array.from(n.values());
}
function ba(e, t) {
	return e.filter((e) => !t.some((t) => t.value === e));
}
function xa(e, t, n) {
	if (typeof t == "string") {
		if (e.length === 1 && t !== "") {
			let r = new Map(n);
			return r.set(e[0], t), r;
		}
		return new Map(n);
	}
	if (Array.isArray(t) && e.length === t.length) {
		let n = /* @__PURE__ */ new Map();
		for (let r = 0; r < e.length; r++) {
			let i = t[r], a = e[r];
			typeof i == "string" && a != null && a !== "" && n.set(a, i);
		}
		return n;
	}
	return new Map(n);
}
function Sa(e, t) {
	let n = [];
	for (let r of e) {
		let e = t.get(r);
		typeof e == "string" && n.push({
			label: e,
			value: r
		});
	}
	return n;
}
function Ca(e, t, n = []) {
	return ya(n, e.filter((e) => t.some((t) => e.value === t)));
}
//#endregion
//#region src/crud/utils/resolveLabelSourcePath.ts
function wa(e, t, n) {
	if (e.includes(".")) return e;
	let r = t || n, i = r.lastIndexOf(".");
	return i === -1 ? e : `${r.slice(0, i)}.${e}`;
}
//#endregion
//#region src/crud/utils/useFormPathValue.ts
function Ta(e) {
	let { control: t, getValues: n } = Pe(), r = Ie({ control: t });
	if (e) return Yr(r && Object.keys(r).length > 0 ? r : n(), e);
}
function Ea(e = {}) {
	let t = e.popupMatchSelectWidth ?? !1;
	return t === !1 ? {
		popupMatchSelectWidth: !1,
		styles: { popup: { root: { minWidth: e.popupMinWidth ?? 360 } } }
	} : { popupMatchSelectWidth: t };
}
//#endregion
//#region src/crud/utils/referenceSelectNotFoundContent.tsx
function Da(e) {
	return e ? /* @__PURE__ */ J(U, { size: "small" }) : void 0;
}
//#endregion
//#region src/crud/utils/referenceSelectSelectedProps.ts
function Oa(e, t, n) {
	return {
		loading: e || t,
		disabled: !!(n || t)
	};
}
function ka(e, t, n) {
	return e ? n : t;
}
//#endregion
//#region src/crud/utils/useChoices.ts
var Aa = 20, ja = 300, Ma = /* @__PURE__ */ new Map(), Na = /* @__PURE__ */ new Map();
function Pa(e, t) {
	return typeof e == "function" ? `fn:${t ?? ""}` : Array.isArray(e) ? `static:${e.length}` : `res:${e.resource}:${JSON.stringify(e.filter ?? {})}:${t ?? ""}`;
}
async function Fa(e, t, n, r, i) {
	return typeof e == "function" ? e({
		dataProvider: t,
		search: i
	}) : Array.isArray(e) ? e : (await t.getList(e.resource, {
		filter: {
			...e.filter,
			...i ? { q: i } : {}
		},
		pagination: {
			page: 1,
			perPage: Aa
		}
	})).data.map((e) => ({
		label: _a(e, n),
		value: e[r],
		record: e
	}));
}
function Ia(e, t, n, r, i, a) {
	let o = Pa(e, i);
	if (a) {
		let e = Ma.get(o);
		if (e && !i) return Promise.resolve(e);
	}
	let s = Na.get(o);
	if (s) return s;
	let c = Fa(e, t, n, r, i).then((e) => (a && !i && Ma.set(o, e), e)).finally(() => {
		Na.delete(o);
	});
	return Na.set(o, c), c;
}
function La(e, t, n = "name", r = "id", i, o = {}) {
	let c = gr(i, i ? ja : 0), { lazy: f = !1, active: p = !1, selectedValues: m, selectedRecords: h, selectedLabels: g, fetchSelected: _ = !0, cache: v } = o, y = v ?? !f, b = _n(), x = l(() => {
		if (e) return e;
		if (t) return {
			resource: t,
			filter: c ? { q: c } : void 0
		};
	}, [
		e,
		t,
		c
	]), S = x ? Pa(x, c) : void 0, C = l(() => ha(m, r), [m, r]), w = l(() => va(ga(m, h, r), n, r), [
		m,
		h,
		n,
		r
	]), T = u(/* @__PURE__ */ new Map()), E = l(() => (T.current = xa(C, g, T.current), Sa(C, T.current)), [C, g]), D = l(() => ya(w, E), [w, E]), O = !!(x && (!f || p || Array.isArray(x))), [k, A] = d(() => D.length ? D : !S || c || f || !y ? [] : Ma.get(S) ?? []), [ee, j] = d(() => O ? !y || !S || c ? !!x : !Ma.has(S) : !1), [M, N] = d(() => !!(_ && t && ba(C, D).length)), P = u(k);
	P.current = k;
	let F = u(C);
	F.current = C;
	let I = u(0);
	s(() => {
		D.length && A((e) => ya(e, D));
	}, [D]);
	let L = a(async () => {
		let e = ++I.current, t = () => e === I.current;
		if (!x || !O) {
			!x && t() && A(D), t() && j(!1);
			return;
		}
		if (y) {
			let e = Pa(x, c), t = Ma.get(e);
			if (t && !c) {
				A((e) => ya(Ca(e, F.current, D), t)), j(!1);
				return;
			}
		}
		j(!0), f && A((e) => Ca(e, F.current, D));
		try {
			let e = await Ia(x, b, n, r, c, y);
			if (!t()) return;
			A((t) => ya(Ca(t, F.current, D), e));
		} catch {
			if (!t()) return;
			!C.length && !D.length ? A([]) : f && A((e) => Ca(e, F.current, D));
		} finally {
			t() && j(!1);
		}
	}, [
		x,
		O,
		y,
		b,
		n,
		r,
		c,
		f,
		C.length,
		D
	]);
	s(() => {
		L();
	}, [L]), s(() => {
		f && !p && !i && (A((e) => Ca(e, C, D)), j(!1));
	}, [
		f,
		p,
		i,
		D,
		C
	]), s(() => {
		if (!_ || !t || !C.length) {
			N(!1);
			return;
		}
		let e = ba(C, ya(D, P.current));
		if (!e.length) {
			N(!1);
			return;
		}
		let i = !1;
		return N(!0), (async () => {
			let a = [];
			for (let i of e) try {
				let e = (await b.getOne(t, i)).data;
				a.push({
					label: _a(e, n),
					value: e[r],
					record: e
				});
			} catch {
				a.push({
					label: String(i),
					value: i
				});
			}
			i || (a.length && A((e) => {
				let t = a.filter((t) => !e.some((e) => e.value === t.value));
				return t.length ? ya(e, t) : e;
			}), N(!1));
		})(), () => {
			i = !0;
		};
	}, [
		_,
		t,
		b,
		n,
		r,
		C,
		D
	]);
	let R = a((e) => k.find((t) => t.value === e)?.label ?? String(e ?? "—"), [k]);
	return {
		options: k,
		loading: ee,
		selectedLoading: M,
		labelForValue: R,
		labelsForValues: a((e) => e?.length ? e.map((e) => R(e)).join(", ") : "—", [R]),
		optionForValue: a((e) => k.find((t) => t.value === e), [k]),
		reload: L,
		upsertOption: a((e) => {
			A((t) => ya(t, [e]));
		}, [])
	};
}
//#endregion
//#region src/crud/fields/ReferenceInputActions.tsx
function Ra({ reference: e, referenceForm: t, referencePermissions: n, referenceTitle: r, referenceDefaultValues: i, referenceModalWidth: a, selectedId: o, disabled: s, onCreated: c, onUpdated: l }) {
	let { labels: u, t: f } = Z(), p = Nt(), m = r ?? e ?? u.record, h = !!(e && t) && Wt(p, n, "add"), g = !!(e && t && o != null && o !== "") && Wt(p, n, "change"), [_, v] = d(null);
	return !h && !g ? null : /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ Y(H, {
		size: 4,
		children: [h ? /* @__PURE__ */ J(W, {
			title: f("addRecord", { title: String(m) }),
			children: /* @__PURE__ */ J(T, {
				type: "default",
				icon: /* @__PURE__ */ J(Te, {}),
				disabled: s,
				"aria-label": f("addRecord", { title: String(m) }),
				onClick: () => v("new")
			})
		}) : null, g ? /* @__PURE__ */ J(W, {
			title: f("editRecord", { title: String(m) }),
			children: /* @__PURE__ */ J(T, {
				type: "default",
				icon: /* @__PURE__ */ J(ve, {}),
				disabled: s,
				"aria-label": f("editRecord", { title: String(m) }),
				onClick: () => v(String(o))
			})
		}) : null]
	}), e && t && _ != null ? /* @__PURE__ */ J(fi, {
		resource: e,
		editId: _,
		onClose: () => v(null),
		title: f(_ === "new" ? "addRecord" : "editRecord", { title: String(m) }),
		permissions: n,
		defaultValues: _ === "new" ? i : void 0,
		width: a,
		onSuccess: (e) => {
			let t = e;
			_ === "new" ? c?.(t) : l?.(t);
		},
		children: t
	}) : null] });
}
//#endregion
//#region src/crud/fields/ReferenceField.tsx
function za({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, disabled: a, inputStyle: o, onValueChange: s, lazy: c = !0, fetchSelected: u = !0, value: f, onChange: p, fieldName: m, selectedRecords: h, selectedLabels: g, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let [T, E] = d(), [D, O] = d(!1), k = D || !!T, A = pa(f, r), { options: ee, loading: j, selectedLoading: M, optionForValue: N, upsertOption: P } = La(t, e, n, r, i ? T : void 0, {
		lazy: c,
		active: k,
		selectedValues: f,
		selectedRecords: h,
		selectedLabels: g,
		fetchSelected: u
	}), F = Oa(j, M, a), I = l(() => ee.map((e) => ({
		label: e.label,
		value: e.value
	})), [ee]), L = (e) => ({
		label: _a(e, n),
		value: e[r],
		record: e
	}), R = (e) => {
		let t = L(e);
		P(t), p(t.value), s?.(t.value, t, { name: m });
	}, z = /* @__PURE__ */ J(V, {
		...Ea({
			popupMatchSelectWidth: C,
			popupMinWidth: w
		}),
		value: ka(M, A, void 0),
		onChange: (e) => {
			let t = e ?? null;
			p(t), s?.(t, N(e), { name: m });
		},
		options: I,
		loading: F.loading,
		notFoundContent: Da(F.loading),
		showSearch: i,
		filterOption: i ? !1 : void 0,
		onSearch: i ? E : void 0,
		onOpenChange: (e) => {
			O(e), e || E(void 0);
		},
		allowClear: !0,
		disabled: F.disabled,
		optionFilterProp: "label",
		style: {
			width: "100%",
			minWidth: 160,
			...o
		}
	});
	return S ? /* @__PURE__ */ Y("div", {
		style: {
			display: "flex",
			gap: 8,
			width: "100%",
			alignItems: "flex-start"
		},
		children: [/* @__PURE__ */ J("div", {
			style: {
				flex: 1,
				minWidth: 0
			},
			children: z
		}), /* @__PURE__ */ J(Ra, {
			reference: e,
			referenceForm: _,
			referencePermissions: v,
			referenceTitle: y,
			referenceDefaultValues: b,
			referenceModalWidth: x,
			selectedId: A,
			disabled: F.disabled,
			onCreated: R,
			onUpdated: (e) => P(L(e))
		})]
	}) : z;
}
function Ba({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, disabled: u, hideLabel: d, hidden: f, inputStyle: p, onValueChange: m, lazy: h = !0, recordSource: g, labelSource: _, fetchSelected: v = !0, referenceForm: y, referencePermissions: b, referenceTitle: x, referenceDefaultValues: S, referenceModalWidth: C, referenceActions: w = !0, popupMatchSelectWidth: T, popupMinWidth: E }) {
	let D = Ta(g), O = Ta(_ ? wa(_, t, e) : void 0);
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: d,
		hidden: f,
		children: ({ value: e, onChange: t, disabled: n, name: s }) => /* @__PURE__ */ J(za, {
			reference: r,
			choices: i,
			optionLabel: a,
			optionValue: o,
			search: l,
			disabled: n || u,
			inputStyle: p,
			onValueChange: m,
			lazy: h,
			fetchSelected: v && !(_ && O === void 0),
			value: e,
			onChange: t,
			fieldName: s,
			selectedRecords: g ? D : void 0,
			selectedLabels: _ ? O : void 0,
			referenceForm: y,
			referencePermissions: b,
			referenceTitle: x,
			referenceDefaultValues: S,
			referenceModalWidth: C,
			referenceActions: w,
			popupMatchSelectWidth: T,
			popupMinWidth: E
		})
	});
}
//#endregion
//#region src/crud/fields/ReferenceManyField.tsx
function Va({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, lazy: a = !0, fetchSelected: o = !0, value: s, onChange: c, disabled: u, selectedRecords: f, selectedLabels: p, referenceForm: m, referencePermissions: h, referenceTitle: g, referenceDefaultValues: _, referenceModalWidth: v, referenceActions: y = !0, popupMatchSelectWidth: b, popupMinWidth: x }) {
	let [S, C] = d(), [w, T] = d(!1), E = w || !!S, D = ma(s, r), { options: O, loading: k, selectedLoading: A, upsertOption: ee } = La(t, e, n, r, i ? S : void 0, {
		lazy: a,
		active: E,
		selectedValues: s,
		selectedRecords: f,
		selectedLabels: p,
		fetchSelected: o
	}), j = Oa(k, A, u), M = l(() => O.map((e) => ({
		label: e.label,
		value: e.value
	})), [O]), N = /* @__PURE__ */ J(V, {
		...Ea({
			popupMatchSelectWidth: b,
			popupMinWidth: x
		}),
		mode: "multiple",
		value: ka(A, D, []),
		onChange: (e) => c(e ?? []),
		options: M,
		loading: j.loading,
		notFoundContent: Da(j.loading),
		showSearch: i,
		filterOption: i ? !1 : void 0,
		onSearch: i ? C : void 0,
		onOpenChange: (e) => {
			T(e), e || C(void 0);
		},
		allowClear: !0,
		disabled: j.disabled,
		optionFilterProp: "label",
		style: { width: "100%" }
	});
	return y ? /* @__PURE__ */ Y("div", {
		style: {
			display: "flex",
			gap: 8,
			width: "100%",
			alignItems: "flex-start"
		},
		children: [/* @__PURE__ */ J("div", {
			style: {
				flex: 1,
				minWidth: 0
			},
			children: N
		}), /* @__PURE__ */ J(Ra, {
			reference: e,
			referenceForm: m,
			referencePermissions: h,
			referenceTitle: g,
			referenceDefaultValues: _,
			referenceModalWidth: v,
			disabled: j.disabled,
			onCreated: (e) => {
				let t = e[r];
				ee({
					label: _a(e, n),
					value: t,
					record: e
				});
				let i = Array.isArray(D) ? D : [];
				i.some((e) => e === t) || c([...i, t]);
			}
		})]
	}) : N;
}
function Ha({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, hideLabel: u, hidden: d, disabled: f, lazy: p = !0, recordSource: m, labelSource: h, fetchSelected: g = !0, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let T = Ta(m), E = Ta(h ? wa(h, t, e) : void 0);
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: u,
		hidden: d,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(Va, {
			reference: r,
			choices: i,
			optionLabel: a,
			optionValue: o,
			search: l,
			lazy: p,
			fetchSelected: g && !(h && E === void 0),
			value: e,
			onChange: t,
			disabled: n || f,
			selectedRecords: m ? T : void 0,
			selectedLabels: h ? E : void 0,
			referenceForm: _,
			referencePermissions: v,
			referenceTitle: y,
			referenceDefaultValues: b,
			referenceModalWidth: x,
			referenceActions: S,
			popupMatchSelectWidth: C,
			popupMinWidth: w
		})
	});
}
//#endregion
//#region src/crud/fields/uploadFieldUtils.ts
function Ua(e) {
	return e instanceof File ? !0 : typeof e == "string" && e.length > 0;
}
function Wa(e) {
	if (e instanceof File) return e.name;
	if (typeof e == "string" && e.length > 0) try {
		return new URL(e, "http://local").pathname.split("/").filter(Boolean).pop() || e;
	} catch {
		return e.split("/").filter(Boolean).pop() || e;
	}
}
//#endregion
//#region src/crud/fields/useUploadPreviewUrl.ts
function Ga(e) {
	let [t, n] = d();
	if (s(() => {
		if (e instanceof File) {
			let t = URL.createObjectURL(e);
			return n(t), () => URL.revokeObjectURL(t);
		}
		n(void 0);
	}, [e]), e instanceof File) return t;
	if (typeof e == "string" && e.length > 0) return e;
}
//#endregion
//#region src/crud/fields/ImageField.tsx
function Ka({ value: e, onChange: t, disabled: n, clearable: r, accept: i = "image/*", previewWidth: a = 200 }) {
	let o = u(null), { labels: s } = Z(), c = Ga(e), l = r && Ua(e);
	return /* @__PURE__ */ Y(H, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			c ? /* @__PURE__ */ J(P, {
				src: c,
				alt: "",
				style: {
					maxWidth: a,
					maxHeight: a,
					objectFit: "contain"
				}
			}) : null,
			/* @__PURE__ */ Y(H, {
				wrap: !0,
				children: [/* @__PURE__ */ J(T, {
					icon: /* @__PURE__ */ J(Oe, {}),
					disabled: n,
					onClick: () => o.current?.click(),
					children: s.chooseImage
				}), l ? /* @__PURE__ */ J(T, {
					icon: /* @__PURE__ */ J(ge, {}),
					disabled: n,
					onClick: () => {
						t(null), o.current && (o.current.value = "");
					},
					children: s.clear
				}) : null]
			}),
			/* @__PURE__ */ J("input", {
				ref: o,
				type: "file",
				accept: i,
				disabled: n,
				tabIndex: -1,
				"aria-hidden": !0,
				style: { display: "none" },
				onChange: (e) => {
					let n = e.target.files?.[0];
					t(n ?? null), e.target.value = "";
				}
			})
		]
	});
}
function qa({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c, previewWidth: l }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(Ka, {
			value: e,
			onChange: t,
			disabled: n,
			clearable: s,
			accept: c,
			previewWidth: l
		})
	});
}
//#endregion
//#region src/crud/fields/FileField.tsx
function Ja({ value: e, onChange: t, disabled: n, clearable: r, accept: i }) {
	let a = u(null), { labels: o } = Z(), s = Wa(e), c = typeof e == "string" && e.length > 0 ? e : void 0, l = r && Ua(e);
	return /* @__PURE__ */ Y(H, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			s ? /* @__PURE__ */ Y(H, { children: [/* @__PURE__ */ J(we, {}), c ? /* @__PURE__ */ J(G.Link, {
				href: c,
				target: "_blank",
				rel: "noopener noreferrer",
				children: s
			}) : /* @__PURE__ */ J(G.Text, { children: s })] }) : null,
			/* @__PURE__ */ Y(H, {
				wrap: !0,
				children: [/* @__PURE__ */ J(T, {
					icon: /* @__PURE__ */ J(Oe, {}),
					disabled: n,
					onClick: () => a.current?.click(),
					children: o.chooseFile
				}), l ? /* @__PURE__ */ J(T, {
					icon: /* @__PURE__ */ J(ge, {}),
					disabled: n,
					onClick: () => {
						t(null), a.current && (a.current.value = "");
					},
					children: o.clear
				}) : null]
			}),
			/* @__PURE__ */ J("input", {
				ref: a,
				type: "file",
				accept: i,
				disabled: n,
				tabIndex: -1,
				"aria-hidden": !0,
				style: { display: "none" },
				onChange: (e) => {
					let n = e.target.files?.[0];
					t(n ?? null), e.target.value = "";
				}
			})
		]
	});
}
function Ya({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(Ja, {
			value: e,
			onChange: t,
			disabled: n,
			clearable: s,
			accept: c
		})
	});
}
//#endregion
//#region src/crud/utils/columnDataIndex.ts
function Xa(e) {
	return e.includes(".") ? e.split(".") : e;
}
//#endregion
//#region src/crud/columns/TextColumn.tsx
function Za({ source: e, label: t, sortable: n = !0 }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Xa(e),
			key: e,
			sorter: n ? !0 : void 0
		})
	}), [
		e,
		t,
		n
	])), null;
}
function Qa(e, t, n) {
	return typeof n == "function" ? n(e) : n ? Yr(e, n) : Yr(e, t);
}
//#endregion
//#region src/crud/columns/NumberColumn.tsx
function $a({ source: e, label: t, sortable: n = !0 }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Xa(e),
			key: e,
			sorter: n ? !0 : void 0
		})
	}), [
		e,
		t,
		n
	])), null;
}
//#endregion
//#region src/crud/columns/BooleanColumn.tsx
function eo({ source: e, label: t, sortable: n = !0 }) {
	let { labels: r } = Z();
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Xa(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => e ? r.yes : r.no
		})
	}), [
		e,
		t,
		n,
		r
	])), null;
}
//#endregion
//#region src/crud/utils/formatDateValue.ts
var to = /^\d{4}-\d{2}-\d{2}$/;
function no(e) {
	return String(e).padStart(2, "0");
}
function ro(e) {
	if (e == null || e === "") return "—";
	if (typeof e == "string" && to.test(e)) return e;
	let t = e instanceof Date ? e : new Date(String(e));
	return Number.isNaN(t.getTime()) ? typeof e == "string" ? e.slice(0, 10) : "—" : `${t.getFullYear()}-${no(t.getMonth() + 1)}-${no(t.getDate())}`;
}
//#endregion
//#region src/crud/columns/DateColumn.tsx
function io({ source: e, label: t, sortable: n = !0 }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Xa(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => ro(e)
		})
	}), [
		e,
		t,
		n
	])), null;
}
//#endregion
//#region src/crud/columns/ReferenceColumn.tsx
function ao({ record: e, source: t, display: n, reference: r, choices: i, optionLabel: a, optionValue: o }) {
	let { labelForValue: s } = La(i, r, a, o), c = Yr(e, t);
	if (typeof n == "function") return /* @__PURE__ */ J(q, { children: n(e) });
	if (n && n !== t) {
		let r = Qa(e, t, n);
		return /* @__PURE__ */ J(q, { children: r == null ? "—" : String(r) });
	}
	return /* @__PURE__ */ J(q, { children: s(c) });
}
function oo({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", display: o, sortable: s = !0 }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: s,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: s ? !0 : void 0,
			render: (s, c) => /* @__PURE__ */ J(ao, {
				record: c,
				source: e,
				label: t,
				reference: n,
				choices: r,
				optionLabel: i,
				optionValue: a,
				display: o ?? i
			})
		})
	}), [
		e,
		t,
		s,
		n,
		r,
		i,
		a,
		o
	])), null;
}
//#endregion
//#region src/crud/columns/ReferenceManyColumn.tsx
function so({ record: e, source: t, reference: n, choices: r, optionLabel: i, optionValue: a }) {
	let { labelsForValues: o } = La(r, n, i, a), s = Yr(e, t);
	return /* @__PURE__ */ J(q, { children: o(Array.isArray(s) ? s : []) });
}
function co({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", sortable: o = !1 }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: o,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: o ? !0 : void 0,
			render: (t, o) => /* @__PURE__ */ J(so, {
				record: o,
				source: e,
				reference: n,
				choices: r,
				optionLabel: i,
				optionValue: a
			})
		})
	}), [
		e,
		t,
		o,
		n,
		r,
		i,
		a
	])), null;
}
//#endregion
//#region src/crud/columns/ImageColumn.tsx
function lo({ source: e, label: t, sortable: n = !1, width: r = 40, height: i = 40, objectFit: a = "cover", borderRadius: o = 4, alt: s = "" }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Xa(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => e == null || e === "" ? null : /* @__PURE__ */ J("img", {
				src: String(e),
				alt: s,
				style: {
					width: r,
					height: i,
					objectFit: a,
					borderRadius: o
				}
			})
		})
	}), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s
	])), null;
}
//#endregion
//#region src/crud/columns/CustomColumn.tsx
function uo({ source: e, label: t, sortable: n = !1, render: r }) {
	return hr(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			key: e,
			render: (e, t) => r(t)
		})
	}), [
		e,
		t,
		n,
		r
	])), null;
}
//#endregion
//#region src/crud/filters/NumberFilter.tsx
function fo({ source: e, label: t }) {
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ J(I, {
			placeholder: t ?? e,
			value: n,
			onChange: (e) => r(e ?? void 0),
			style: { minWidth: 120 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/BooleanFilter.tsx
function po({ source: e, label: t }) {
	let { labels: n } = Z();
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: r, onChange: i }) => /* @__PURE__ */ J(V, {
			allowClear: !0,
			placeholder: t ?? e,
			value: r,
			onChange: (e) => i(e),
			options: [{
				label: n.yes,
				value: !0
			}, {
				label: n.no,
				value: !1
			}],
			style: { minWidth: 100 }
		})
	}), [
		e,
		t,
		n
	])), null;
}
//#endregion
//#region src/crud/filters/DateFilter.tsx
function mo({ source: e, label: t }) {
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ J(k, {
			allowClear: !0,
			placeholder: t ?? e,
			value: n ? Le(String(n)) : null,
			onChange: (e) => r(e ? e.format("YYYY-MM-DD") : void 0),
			style: { minWidth: 160 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/DateRangeFilter.tsx
var ho = (e) => e ? Le(String(e)) : null;
function go({ fromSource: e, toSource: t, presets: n }) {
	let r = Cr();
	return r ? /* @__PURE__ */ J(k.RangePicker, {
		allowClear: !0,
		allowEmpty: [!0, !0],
		presets: n,
		value: [ho(r.values[e]), ho(r.values[t])],
		onChange: (n) => r.setFilterValues({
			[e]: n?.[0]?.format("YYYY-MM-DD"),
			[t]: n?.[1]?.format("YYYY-MM-DD")
		})
	}) : null;
}
function _o({ fromSource: e, toSource: t, label: n, presets: r }) {
	return wr(l(() => ({
		key: e,
		source: e,
		label: n,
		render: () => /* @__PURE__ */ J(go, {
			fromSource: e,
			toSource: t,
			presets: r
		})
	}), [
		e,
		t,
		n,
		r
	])), null;
}
//#endregion
//#region src/crud/filters/SelectFilter.tsx
function vo({ source: e, label: t, choices: n, multiple: r }) {
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: i, onChange: a }) => /* @__PURE__ */ J(V, {
			allowClear: !0,
			mode: r ? "multiple" : void 0,
			placeholder: t ?? e,
			value: i,
			onChange: a,
			options: n,
			style: { minWidth: 160 }
		})
	}), [
		e,
		t,
		n,
		r
	])), null;
}
//#endregion
//#region src/crud/filters/ReferenceFilter.tsx
function yo({ source: e, label: t, reference: n, choices: r, optionLabel: i, optionValue: a, multiple: o, search: s, lazy: c = !0, fetchSelected: l = !0, popupMatchSelectWidth: u, popupMinWidth: f, value: p, onChange: m }) {
	let [h, g] = d(), [_, v] = d(!1), { options: y, loading: b, selectedLoading: x } = La(r, n, i, a, s ? h : void 0, {
		lazy: c,
		active: _ || !!h,
		selectedValues: p,
		fetchSelected: l
	}), S = Oa(b, x), C = p;
	return /* @__PURE__ */ J(V, {
		...Ea({
			popupMatchSelectWidth: u,
			popupMinWidth: f
		}),
		allowClear: !0,
		mode: o ? "multiple" : void 0,
		placeholder: t ?? e,
		value: ka(x, C, o ? [] : void 0),
		onChange: m,
		options: y.map((e) => ({
			label: e.label,
			value: e.value
		})),
		loading: S.loading,
		disabled: S.disabled,
		notFoundContent: Da(S.loading),
		showSearch: s,
		filterOption: s ? !1 : void 0,
		onSearch: s ? g : void 0,
		onOpenChange: (e) => {
			v(e), e || g(void 0);
		},
		optionFilterProp: "label",
		style: { minWidth: 180 }
	});
}
function bo({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", multiple: o, search: s, lazy: c = !0, fetchSelected: u = !0, popupMatchSelectWidth: d, popupMinWidth: f }) {
	return wr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: l, onChange: p }) => /* @__PURE__ */ J(yo, {
			source: e,
			label: t,
			reference: n,
			choices: r,
			optionLabel: i,
			optionValue: a,
			multiple: o,
			search: s,
			lazy: c,
			fetchSelected: u,
			popupMatchSelectWidth: d,
			popupMinWidth: f,
			value: l,
			onChange: p
		})
	}), [
		e,
		t,
		n,
		r,
		i,
		a,
		o,
		s,
		c,
		u,
		d,
		f
	])), null;
}
function xo(e) {
	return /* @__PURE__ */ J(bo, {
		...e,
		multiple: !0
	});
}
//#endregion
export { mn as AdminApp, tn as AdminLayout, Xe as AdminLocaleProvider, sr as AppHub, cr as AppLauncherButton, it as AppThemeProvider, rr as AuthAlternateLink, ir as AuthPageLayout, Dt as AuthProvider, eo as BooleanColumn, Qi as BooleanField, po as BooleanFilter, uo as CustomColumn, _r as DEFAULT_TEXT_FILTER_DEBOUNCE_MS, gn as DataProvider, io as DateColumn, ia as DateField, mo as DateFilter, _o as DateRangeFilter, aa as DateTimeField, ot as DensitySwitch, Sn as EXPECTED_VALIDATION_BODY_HINT, $ as FieldWrapper, Ya as FileField, Oi as FilterBar, yt as FilterMemorySwitch, Gi as FormStep, qi as FormSteps, Hi as FormTab, Wi as FormTabs, nn as Guard, an as GuestOnly, Ni as HiddenSources, lo as ImageColumn, qa as ImageField, Li as InlineFormSet, Ri as InlineFormSetStacked, ar as LoginPage, $a as NumberColumn, Zi as NumberField, fo as NumberFilter, da as PasswordField, Mt as PermissionsProvider, or as PlaceholderPage, rn as Protected, oo as ReferenceColumn, Ba as ReferenceField, bo as ReferenceFilter, co as ReferenceManyColumn, Ha as ReferenceManyField, xo as ReferenceManyFilter, on as RequirePermission, ki as ResourceForm, fi as ResourceFormModal, Ei as ResourceList, la as SelectField, vo as SelectFilter, Xi as TextAreaField, Za as TextColumn, Yi as TextField, br as TextFilter, bt as ThemeSwitch, xt as ThemeToolbar, ca as TimeField, Xn as applyInMemoryListParams, Q as asStringMessages, Zr as buildFormPayload, Qr as buildInlineRowsPayload, si as buildResourceFormSubmitBody, Xa as columnDataIndex, bn as combineResourceHandlers, pn as createAdminRouter, Zn as createMemoryResourceHandlers, Pt as createPermissionsChecker, Qn as createRestResourceHandlers, At as createSessionStorageAuthAdapter, qe as defaultAdminLabels, dn as deriveAuthPaths, On as describeNonStandardValidationBody, zt as filterFlatNavItems, Gt as filterNavByPermission, Lt as filterNavItems, Jn as filterRows, In as finalizeFormErrors, Rt as flattenNavLeaves, Fn as flattenNestedArrayErrors, Je as formatLabel, jn as getErrorBody, Yr as getFormValue, It as getNavItemLabel, sn as getRouteAccess, Gn as getRowById, $r as hasUploadValues, xn as isAbortError, Pi as nestedFieldPath, zn as parseDjangoDRFFormErrors, Bn as parseDotNetFormErrors, Vn as parseNodeFormErrors, cn as partitionAdminRoutes, oi as prepareFormSubmitBody, Nn as resolveErrorBody, wa as resolveLabelSourcePath, Xr as setFormValue, er as toDjangoRestOrdering, ai as toFormData, nr as toJsonApiSort, tr as toODataOrderBy, ci as useAbortableEffect, Z as useAdminLabels, Ot as useAuth, Ft as useCan, La as useChoices, _n as useDataProvider, Dr as useFormMetaOptional, Ze as useIsRtl, bi as useListQueryState, Nt as usePermissions, Pr as useRegisterPayloadField, Fr as useRegisterSectionField, Si as useResourceListContext, at as useThemeMode };
