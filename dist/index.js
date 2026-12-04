import { Children as e, createContext as t, createElement as n, forwardRef as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Link as f, Navigate as p, Outlet as m, RouterProvider as h, createBrowserRouter as g, useLocation as _, useNavigate as v, useParams as y, useSearchParams as b } from "react-router-dom";
import { Alert as x, App as S, Avatar as C, Button as w, Card as T, Col as E, ConfigProvider as D, DatePicker as O, Drawer as k, Dropdown as A, Flex as j, Form as M, Grid as ee, Image as N, Input as P, InputNumber as F, Layout as I, List as te, Menu as L, Modal as R, Pagination as z, Popover as B, Row as ne, Segmented as re, Select as V, Space as H, Spin as ie, Steps as ae, Switch as oe, Table as se, Tabs as ce, TimePicker as le, Tooltip as U, Typography as W, theme as G } from "antd";
import { Fragment as K, jsx as q, jsxs as J } from "react/jsx-runtime";
import { AppstoreOutlined as Y, ArrowLeftOutlined as ue, ArrowRightOutlined as de, CaretDownOutlined as fe, CaretUpOutlined as pe, ColumnHeightOutlined as me, DeleteOutlined as he, DesktopOutlined as ge, EditOutlined as _e, LayoutOutlined as ve, LogoutOutlined as ye, MenuOutlined as be, MoonOutlined as xe, PaperClipOutlined as Se, PlusOutlined as Ce, SearchOutlined as we, SettingOutlined as Te, SunOutlined as X, UploadOutlined as Ee, UserOutlined as De } from "@ant-design/icons";
import { Controller as Oe, FormProvider as ke, useFieldArray as Ae, useForm as je, useFormContext as Me, useFormState as Ne, useWatch as Pe } from "react-hook-form";
import Fe from "dayjs";
import './index.css';//#region \0rolldown/runtime.js
var Ie = Object.create, Le = Object.defineProperty, Re = Object.getOwnPropertyDescriptor, ze = Object.getOwnPropertyNames, Be = Object.getPrototypeOf, Ve = Object.prototype.hasOwnProperty, He = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), Ue = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = ze(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Ve.call(e, s) && s !== n && Le(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Re(t, s)) || r.enumerable
	});
	return e;
}, We = (e, t, n) => (n = e == null ? {} : Ie(Be(e)), Ue(t || !e || !e.__esModule ? Le(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), Ge = {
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
function Ke(e, t) {
	return t ? e.replace(/\{(\w+)\}/g, (e, n) => n in t ? String(t[n]) : e) : e;
}
//#endregion
//#region src/i18n/AdminLocaleProvider.tsx
var qe = t({ labels: Ge });
function Je({ children: e, labels: t }) {
	let n = t ? JSON.stringify(t) : "", r = l(() => ({ labels: {
		...Ge,
		...n ? JSON.parse(n) : {}
	} }), [n]);
	return /* @__PURE__ */ q(qe.Provider, {
		value: r,
		children: e
	});
}
function Z() {
	let { labels: e } = o(qe);
	return {
		labels: e,
		t: a((t, n) => Ke(e[t], n), [e])
	};
}
function Ye() {
	let { direction: e } = o(D.ConfigContext);
	return e === "rtl";
}
//#endregion
//#region src/context/AppThemeProvider.tsx
var Xe = t(null);
function Ze(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "light" || t === "dark" || t === "system") return t;
	} catch {}
	return "system";
}
function Qe() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function $e(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "comfortable" || t === "compact") return t;
	} catch {}
	return "compact";
}
var et = "ding-react-admin-theme-mode", tt = "ding-react-admin-theme-density";
function nt({ children: e, modeStorageKey: t = et, densityStorageKey: n = tt, direction: r, locale: i, labels: a }) {
	let [o, c] = d(() => Ze(t)), [u, f] = d(() => $e(n)), [p, m] = d(Qe);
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
		let e = _ === "dark" ? G.darkAlgorithm : G.defaultAlgorithm;
		return { algorithm: u === "compact" ? [e, G.compactAlgorithm] : e };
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
	return /* @__PURE__ */ q(Xe.Provider, {
		value: y,
		children: /* @__PURE__ */ q(D, {
			theme: v,
			direction: r,
			locale: i,
			children: /* @__PURE__ */ q(Je, {
				labels: a,
				children: e
			})
		})
	});
}
function rt() {
	let e = o(Xe);
	if (!e) throw Error("useThemeMode must be used within AppThemeProvider");
	return e;
}
//#endregion
//#region src/components/DensitySwitch.tsx
function it() {
	let { density: e, setDensity: t } = rt(), { labels: n } = Z();
	return /* @__PURE__ */ q(re, {
		size: "small",
		value: e,
		options: [{
			label: n.densityComfortable,
			value: "comfortable",
			icon: /* @__PURE__ */ q(ve, {})
		}, {
			label: n.densityCompact,
			value: "compact",
			icon: /* @__PURE__ */ q(me, {})
		}],
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/components/ThemeSwitch.tsx
function at() {
	let { mode: e, setMode: t } = rt(), { labels: n } = Z();
	return /* @__PURE__ */ q(re, {
		size: "small",
		value: e,
		options: [
			{
				label: n.themeLight,
				value: "light",
				icon: /* @__PURE__ */ q(X, {})
			},
			{
				label: n.themeDark,
				value: "dark",
				icon: /* @__PURE__ */ q(xe, {})
			},
			{
				label: n.themeAuto,
				value: "system",
				icon: /* @__PURE__ */ q(ge, {})
			}
		],
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/components/ThemeToolbar.tsx
function ot() {
	let { token: e } = G.useToken(), { labels: t } = Z();
	return /* @__PURE__ */ q(B, {
		placement: ee.useBreakpoint().lg ? "bottomRight" : "bottom",
		trigger: "click",
		content: /* @__PURE__ */ J(H, {
			orientation: "vertical",
			size: "middle",
			style: {
				minWidth: 240,
				maxWidth: "min(92vw, 320px)"
			},
			children: [/* @__PURE__ */ q(at, {}), /* @__PURE__ */ q(it, {})]
		}),
		styles: { content: { padding: e.paddingSM } },
		children: /* @__PURE__ */ q(w, {
			type: "default",
			icon: /* @__PURE__ */ q(Te, {}),
			"aria-label": t.displaySettings
		})
	});
}
//#endregion
//#region src/components/NavMenuSearch.tsx
function st({ value: e, onChange: t, placeholder: n, variant: r = "on-dark" }) {
	let { token: i } = G.useToken(), { labels: a } = Z(), o = n ?? a.searchMenu, s = r === "on-dark";
	return /* @__PURE__ */ q("div", {
		style: {
			flexShrink: 0,
			paddingInline: i.paddingSM,
			paddingBlock: i.paddingXS
		},
		children: /* @__PURE__ */ q(D, {
			theme: s ? { token: { colorTextPlaceholder: "rgba(255, 255, 255, 0.45)" } } : void 0,
			children: /* @__PURE__ */ q(P, {
				allowClear: !0,
				size: "small",
				value: e,
				onChange: (e) => {
					t(e.target.value);
				},
				placeholder: o,
				prefix: /* @__PURE__ */ q(we, { style: { color: s ? "rgba(255, 255, 255, 0.45)" : i.colorTextDescription } }),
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
var ct = r(function({ children: e, className: t, style: n, variant: r = "default" }, i) {
	let { token: a } = G.useToken(), o = r === "on-dark" ? "rgba(255, 255, 255, 0.22)" : a.colorTextQuaternary, s = r === "on-dark" ? "rgba(255, 255, 255, 0.38)" : a.colorTextTertiary;
	return /* @__PURE__ */ q("div", {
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
}), lt = t(null), ut = "User";
function dt(e) {
	return e.getUserLabel?.() ?? ut;
}
function ft({ children: e, adapter: t }) {
	let [n, r] = d(() => t.getToken()), [i, o] = d(() => dt(t)), s = a(async (e) => {
		await t.login(e), r(t.getToken()), o(dt(t));
	}, [t]), c = a(() => {
		t.logout(), r(t.getToken()), o(dt(t));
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
	return /* @__PURE__ */ q(lt.Provider, {
		value: u,
		children: e
	});
}
function pt() {
	let e = o(lt);
	if (!e) throw Error("useAuth must be used within AuthProvider");
	return e;
}
var mt = "ding-react-admin-auth";
function ht(e = mt) {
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
var gt = t(null);
function _t({ children: e, can: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ q(gt.Provider, {
		value: n,
		children: e
	});
}
function vt() {
	let e = o(gt);
	if (!e) throw Error("usePermissions must be used within PermissionsProvider");
	return e;
}
function yt(e) {
	return (t) => e()?.includes(t) ?? !1;
}
function bt(e) {
	let t = vt();
	return a(() => t(e), [t, e]);
}
//#endregion
//#region src/layouts/navFilter.ts
function xt(e) {
	let { label: t } = e;
	return typeof t == "string" ? t : typeof t == "number" ? String(t) : "";
}
function St(e, t) {
	let n = t.trim().toLowerCase();
	if (!n) return e;
	function r(e) {
		let t = [];
		for (let i of e) {
			let e = xt(i).toLowerCase().includes(n);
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
function Ct(e, t) {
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
function wt(e, t) {
	let n = t.trim().toLowerCase();
	return n ? e.filter((e) => {
		let t = xt(e).toLowerCase(), r = (e.group ?? "").toLowerCase();
		return t.includes(n) || r.includes(n);
	}) : [];
}
function Tt(e) {
	return `${e}__submenu`;
}
function Et(e) {
	let t = [];
	function n(e) {
		for (let r of e) r.children?.length && (t.push(Tt(r.path)), n(r.children));
	}
	return n(e), t;
}
//#endregion
//#region src/components/NavMenuLabel.tsx
function Dt({ label: e, title: t }) {
	let n = Ye();
	return t ? /* @__PURE__ */ q(U, {
		title: t,
		placement: n ? "left" : "right",
		mouseEnterDelay: 0,
		destroyOnHidden: !0,
		children: /* @__PURE__ */ q("span", {
			className: "ding-admin-menu-label",
			children: e
		})
	}) : /* @__PURE__ */ q("span", {
		className: "ding-admin-menu-label",
		children: e
	});
}
//#endregion
//#region src/layouts/navMenuItems.tsx
function Ot(e, t) {
	let n = t?.showLabelTooltip !== !1, r = t?.wrapLabels === !0, i = t?.collapsed === !0;
	return e.map((e) => {
		let a = e.Icon, o = a ? /* @__PURE__ */ q(a, {}) : void 0, s = xt(e), c = s && n ? /* @__PURE__ */ q(Dt, {
			label: e.label,
			title: s
		}) : r ? /* @__PURE__ */ q(Dt, {
			label: e.label,
			title: ""
		}) : e.label, l = i && s ? { title: s } : {};
		return e.children?.length ? {
			key: Tt(e.path),
			icon: o,
			label: c,
			...l,
			children: Ot(e.children, t)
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
function kt(e, t, n) {
	if (!t) return !0;
	let r = t[n];
	return n === "read" && !r && (r = t.list), r ? e(r) : !1;
}
function At(e, t) {
	return e.map((e) => {
		if (e.children?.length) {
			let n = At(e.children, t);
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
var jt = "#001529", Mt = "ding-react-admin-sider-collapsed";
function Nt(e) {
	try {
		return localStorage.getItem(e) === "1";
	} catch {
		return !1;
	}
}
function Pt() {
	return ee.useBreakpoint().lg !== !0;
}
function Ft(e) {
	let t = /* @__PURE__ */ new Set();
	function n(e) {
		for (let r of e) r.children?.length ? n(r.children) : t.add(r.path);
	}
	return n(e), t;
}
function It(e, t) {
	function n(e) {
		for (let r of e) if (r.children?.length) {
			let e = n(r.children);
			if (e !== null) return [Tt(r.path), ...e];
		} else if (r.path === t) return [];
		return null;
	}
	return n(e) ?? [];
}
function Lt({ wrapLabels: e, itemDivider: t = "none" }) {
	let n = ["ding-admin-nav-menu"];
	return e && n.push("ding-admin-nav-menu--wrap-labels"), t === "full" ? n.push("ding-admin-nav-menu--item-divider-full") : t === "inset" && n.push("ding-admin-nav-menu--item-divider-inset"), n.join(" ");
}
function Rt({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, navQuery: o, onNavQueryChange: s, showNavSearch: c, navSearchPlaceholder: l, scrollVariant: u, searchVariant: d, wrapLabels: f, itemDivider: p }) {
	return /* @__PURE__ */ J(K, { children: [c && !n ? /* @__PURE__ */ q(st, {
		value: o,
		onChange: s,
		placeholder: l,
		variant: d
	}) : null, /* @__PURE__ */ q(ct, {
		variant: u,
		style: {
			flex: 1,
			minHeight: 0,
			overflowY: "auto",
			overflowX: "hidden"
		},
		children: /* @__PURE__ */ q(zt, {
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
function zt({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, wrapLabels: o, itemDivider: s }) {
	let c = Ye();
	return /* @__PURE__ */ q(L, {
		className: Lt({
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
function Bt({ navItems: e, brand: t, collapsedBrand: n, mobileDrawerTitle: r, headerExtras: i, userMenuItems: o, onUserMenuClick: c, loginPath: f = "/login", siderCollapsedStorageKey: p = Mt, navSearch: h = !0, navMenu: g, hideSider: y = !1 }) {
	let b = v(), x = _(), { labels: S } = Z(), T = Ye(), E = t ?? S.brand, D = n ?? S.collapsedBrand, { resolved: O } = rt(), j = O === "dark", { logout: M, userLabel: ee } = pt(), N = vt(), [P, F] = d(() => Nt(p)), [te, L] = d(!1), R = Pt(), { token: z } = G.useToken(), B = u(null), [ne, re] = d(""), V = h !== !1, H = typeof h == "object" ? h.placeholder : void 0, ie = g?.wrapLabels !== !1, ae = g?.itemDivider ?? "inset", oe = r ?? E, se = () => {
		M(), b(f, { replace: !0 });
	}, ce = a((e) => {
		F(e);
		try {
			localStorage.setItem(p, e ? "1" : "0");
		} catch {}
	}, [p]);
	s(() => {
		R || L(!1);
	}, [R]), s(() => {
		L(!1);
	}, [x.pathname]), s(() => {
		B.current?.scrollTo({
			top: 0,
			left: 0
		});
	}, [x.pathname]), s(() => {
		P && re("");
	}, [P]);
	let le = l(() => At(e, N), [e, N]), U = ne.trim(), K = U.length > 0, Y = l(() => K ? St(le, U) : le, [
		le,
		U,
		K
	]), ue = l(() => Ft(Y), [Y]), de = l(() => Ot(Y, {
		showLabelTooltip: !P && !ie,
		wrapLabels: ie && !P,
		collapsed: P
	}), [
		Y,
		P,
		ie
	]), fe = l(() => Et(Y), [Y]), pe = l(() => It(le, x.pathname), [le, x.pathname]), [me, he] = d(() => It(le, x.pathname));
	s(() => {
		he((e) => [...new Set([...e, ...pe])]);
	}, [pe]);
	let ge = a((e) => {
		he(e);
	}, []), _e = K ? fe : me, ve = a((e) => {
		re(e);
	}, []), xe = l(() => [{
		key: "logout",
		icon: /* @__PURE__ */ q(ye, {}),
		label: S.logOut,
		danger: !0
	}], [S]), Se = o ?? xe, Ce = (e) => {
		if (c) {
			c(e);
			return;
		}
		e.key === "logout" && se();
	}, we = j ? z.colorBgContainer : jt, Te = j ? "default" : "on-dark", X = j ? "app" : "on-dark", Ee = [x.pathname], Oe = (e) => {
		ue.has(e) && (b(e), R && L(!1));
	};
	return /* @__PURE__ */ J(I, {
		style: {
			height: "100vh",
			width: "100%",
			overflow: "hidden",
			background: z.colorBgLayout
		},
		children: [
			!y && !R && /* @__PURE__ */ q(I.Sider, {
				collapsible: !0,
				collapsed: P,
				onCollapse: ce,
				collapsedWidth: 64,
				style: {
					background: we,
					height: "100vh",
					overflow: "hidden",
					borderInlineEnd: j ? `1px solid ${z.colorSplit}` : void 0
				},
				children: /* @__PURE__ */ J("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						height: "100%",
						overflow: "hidden"
					},
					children: [/* @__PURE__ */ q("div", {
						style: {
							height: 64,
							flexShrink: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontWeight: 600
						},
						children: /* @__PURE__ */ q(W.Text, {
							strong: !0,
							style: { color: z.colorTextLightSolid },
							children: P ? D : E
						})
					}), /* @__PURE__ */ q(Rt, {
						menuItems: de,
						selectedKeys: Ee,
						inlineCollapsed: P,
						openKeys: _e,
						onOpenChange: ge,
						onNavigate: Oe,
						navQuery: ne,
						onNavQueryChange: ve,
						showNavSearch: V,
						navSearchPlaceholder: H,
						scrollVariant: Te,
						searchVariant: X,
						wrapLabels: ie,
						itemDivider: ae
					})]
				})
			}),
			!y && R && /* @__PURE__ */ q(k, {
				title: /* @__PURE__ */ q(W.Text, {
					strong: !0,
					style: { color: z.colorTextLightSolid },
					children: oe
				}),
				placement: T ? "right" : "left",
				size: 280,
				onClose: () => L(!1),
				open: te,
				styles: {
					header: {
						background: we,
						borderBottom: `1px solid ${z.colorSplit}`
					},
					body: {
						padding: 0,
						background: we
					}
				},
				destroyOnHidden: !0,
				children: /* @__PURE__ */ q("div", {
					style: {
						display: "flex",
						flexDirection: "column",
						height: "100%",
						overflow: "hidden"
					},
					children: /* @__PURE__ */ q(Rt, {
						menuItems: de,
						selectedKeys: Ee,
						inlineCollapsed: !1,
						openKeys: _e,
						onOpenChange: ge,
						onNavigate: Oe,
						navQuery: ne,
						onNavQueryChange: ve,
						showNavSearch: V,
						navSearchPlaceholder: H,
						scrollVariant: Te,
						searchVariant: X,
						wrapLabels: ie,
						itemDivider: ae
					})
				})
			}),
			/* @__PURE__ */ J(I, {
				style: {
					minWidth: 0,
					flex: 1,
					height: "100vh",
					overflow: "hidden",
					display: "flex",
					flexDirection: "column"
				},
				children: [/* @__PURE__ */ J(I.Header, {
					style: {
						background: z.colorBgContainer,
						paddingInline: z.paddingLG,
						display: "flex",
						alignItems: "center",
						gap: z.marginSM,
						lineHeight: "normal",
						flexShrink: 0
					},
					children: [
						!y && R && /* @__PURE__ */ q(w, {
							type: "text",
							icon: /* @__PURE__ */ q(be, {}),
							onClick: () => L(!0),
							"aria-label": S.openNavigation
						}),
						/* @__PURE__ */ q("div", { style: {
							flex: 1,
							minWidth: 0
						} }),
						i,
						/* @__PURE__ */ q(ot, {}),
						/* @__PURE__ */ q(A, {
							menu: {
								items: Se,
								onClick: Ce
							},
							trigger: ["click"],
							children: /* @__PURE__ */ J(w, {
								type: "text",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: z.marginXS,
									maxWidth: R ? 44 : void 0,
									paddingInline: R ? z.paddingXS : void 0
								},
								"aria-label": S.accountMenu,
								children: [/* @__PURE__ */ q(C, {
									size: "small",
									icon: /* @__PURE__ */ q(De, {})
								}), !R && /* @__PURE__ */ q(W.Text, {
									type: "secondary",
									ellipsis: !0,
									style: { maxWidth: 160 },
									children: ee
								})]
							})
						})
					]
				}), /* @__PURE__ */ q(I.Content, {
					style: {
						minWidth: 0,
						flex: 1,
						minHeight: 0,
						display: "flex",
						flexDirection: "column"
					},
					children: /* @__PURE__ */ q(ct, {
						ref: B,
						style: {
							margin: R ? z.marginSM : z.marginLG,
							flex: 1,
							minHeight: 0,
							overflow: "auto"
						},
						children: /* @__PURE__ */ q(m, {})
					})
				})]
			})
		]
	});
}
//#endregion
//#region src/router/guards.tsx
function Vt({ when: e, redirect: t, children: n }) {
	return e ? n : /* @__PURE__ */ q(p, {
		to: t,
		replace: !0
	});
}
function Ht({ children: e, redirectTo: t = "/login" }) {
	let { isAuthenticated: n } = pt();
	return /* @__PURE__ */ q(Vt, {
		when: n,
		redirect: t,
		children: e
	});
}
function Ut({ children: e, redirectTo: t = "/" }) {
	let { isAuthenticated: n } = pt();
	return /* @__PURE__ */ q(Vt, {
		when: !n,
		redirect: t,
		children: e
	});
}
function Wt({ permission: e, redirect: t, children: n }) {
	return /* @__PURE__ */ q(Vt, {
		when: vt()(e),
		redirect: t,
		children: n
	});
}
//#endregion
//#region src/router/routeAccess.ts
function Gt(e) {
	return e.access ?? "protected";
}
function Kt(e) {
	let t = [], n = [], r = [];
	for (let i of e) {
		let e = Gt(i);
		e === "guest" ? t.push(i) : e === "public" ? n.push(i) : r.push(i);
	}
	return {
		guest: t,
		public: n,
		protected: r
	};
}
function qt(e) {
	return e.replace(/^\/+/, "");
}
function Jt(e) {
	return `/${qt(e)}`;
}
function Yt(e, t) {
	let { guest: n, protected: r } = Kt(e), i = n.find((e) => "path" in e && e.path), a = r.find((e) => "index" in e && e.index), o = r.find((e) => "path" in e && e.path), s = t?.unauthenticated;
	!s && i && "path" in i && i.path && (s = Jt(i.path));
	let c = t?.afterLogin;
	if (c || (a ? c = "/" : o && "path" in o && o.path && (c = Jt(o.path))), r.length > 0 && !s) throw Error("createAdminRouter: protected routes require redirects.unauthenticated or a guest route (access: \"guest\").");
	if (n.length > 0 && !c) throw Error("createAdminRouter: guest routes require redirects.afterLogin or a protected route (index or path).");
	return {
		loginPath: s ?? "/",
		homePath: c ?? "/"
	};
}
function Xt(e) {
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
function Zt({ navItems: e, children: t, layoutProps: n, redirects: r }) {
	let { loginPath: i, homePath: a } = Yt(t, r), { guest: o, public: s, protected: c } = Kt(t), l = [];
	for (let e of o) !("path" in e) || !e.path || l.push({
		path: qt(e.path),
		element: /* @__PURE__ */ q(Ut, {
			redirectTo: a,
			children: e.element
		})
	});
	for (let e of s) !("path" in e) || !e.path || l.push({
		path: qt(e.path),
		element: e.element
	});
	return c.length > 0 && l.push({
		path: "/",
		element: /* @__PURE__ */ q(Ht, {
			redirectTo: i,
			children: /* @__PURE__ */ q(Bt, {
				navItems: e,
				loginPath: i,
				...n
			})
		}),
		children: c.map(Xt)
	}), l.push({
		path: "*",
		element: /* @__PURE__ */ q(p, {
			to: a,
			replace: !0
		})
	}), g(l, { basename: "/".replace(/\/$/, "") || void 0 });
}
//#endregion
//#region src/app/AdminApp.tsx
function Qt({ navItems: e, routes: t, authRedirects: n, layoutProps: r, theme: i, direction: a, locale: o, labels: s }) {
	let c = l(() => Zt({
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
	return /* @__PURE__ */ q(nt, {
		...i,
		direction: a,
		locale: o,
		labels: s,
		children: /* @__PURE__ */ q(h, { router: c })
	});
}
//#endregion
//#region src/context/DataProvider.tsx
var $t = t(null);
function en({ children: e, value: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ q($t.Provider, {
		value: n,
		children: e
	});
}
function tn() {
	let e = o($t);
	if (!e) throw Error("useDataProvider must be used within DataProvider");
	return e;
}
//#endregion
//#region src/data/resourceHandlers.ts
function nn(e) {
	return "handlers" in e ? e : { handlers: e };
}
function rn(e, t, n) {
	if (!(!e || !t) && !kt(e, t, n)) throw Error("Forbidden");
}
function an(e, t) {
	let { can: n, guard: r, parseFormError: i } = t ?? {}, a = (t) => {
		let n = e[t];
		if (!n) throw Error(`Unknown resource: ${t}`);
		return nn(n);
	};
	return {
		async getList(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "list"), rn(n, o, "list"), i.getList(t);
		},
		async getOne(e, t, i) {
			let { handlers: o, permissions: s } = a(e);
			return r?.(e, "read"), rn(n, s, "read"), o.getOne(t, i);
		},
		async create(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "add"), rn(n, o, "add"), i.create(t);
		},
		async update(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "change"), rn(n, o, "change"), i.update(t);
		},
		async delete(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "delete"), rn(n, o, "delete"), i.delete(t);
		},
		parseFormError: i
	};
}
//#endregion
//#region src/data/abortError.ts
function on(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.name === "AbortError" || t.name === "CanceledError" || t.code === "ERR_CANCELED";
}
//#endregion
//#region src/data/parseFormErrorHelpers.ts
var sn = "Expected HTTP 400 with a JSON object such as `{ \"field_name\": [\"message\"] }` or `{ \"non_field_errors\": [\"message\"] }`.", cn = 300;
function Q(e) {
	if (typeof e == "string") return [e];
	if (Array.isArray(e)) {
		let t = e.filter((e) => typeof e == "string");
		if (t.length) return t;
	}
	return [];
}
function ln(e) {
	return e.length === 1 ? e[0] : e;
}
function un(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function dn(e) {
	return typeof Response < "u" && e instanceof Response ? !0 : typeof e == "object" && !!e && typeof e.json == "function" && typeof e.status == "number" && e.headers != null;
}
function fn(e, t) {
	if (t) return t;
	if (e === null) return "(no JSON body)";
	try {
		let t = JSON.stringify(e);
		return t.length > cn ? `${t.slice(0, cn)}…` : t;
	} catch {
		return String(e);
	}
}
function pn(e, t) {
	return `Non-standard validation response. ${sn} Received: ${fn(e, t?.hint)}`;
}
function mn(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	if (!t || typeof t != "object") return null;
	let n = t.status;
	return typeof n == "number" && (n === 400 || n === 422) ? n : null;
}
function hn(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	return dn(t) ? t.headers.get("content-type") : null;
}
function gn(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (un(t.body)) return t.body;
	if (un(t.data)) return t.data;
	let n = t.response;
	if (n && typeof n == "object" && !Array.isArray(n)) {
		let e = n.data;
		if (un(e)) return e;
	}
	return null;
}
function _n(e) {
	if (un(e)) return e;
	if (Array.isArray(e)) {
		let t = Q(e);
		return t.length ? { non_field_errors: ln(t) } : null;
	}
	return null;
}
async function vn(e) {
	let t = gn(e);
	if (t) return t;
	if (!e || typeof e != "object") return null;
	let n = e.response;
	if (!dn(n)) return null;
	let r = n.headers.get("content-type");
	if (!r || !/application\/json/i.test(r)) return null;
	try {
		return _n(await n.clone().json());
	} catch {
		return null;
	}
}
function yn(e) {
	return Array.isArray(e) ? e.some((e) => e && typeof e == "object" && !Array.isArray(e) && Object.values(e).some((e) => Q(e).length > 0)) : !1;
}
function bn(e, t, n) {
	t.forEach((t, r) => {
		if (!(!t || typeof t != "object" || Array.isArray(t))) for (let [i, a] of Object.entries(t)) {
			let t = Q(a);
			t.length && (n[`${e}.${r}.${i}`] = ln(t));
		}
	});
}
function xn(e, t) {
	return {
		fields: Object.keys(e).length ? e : void 0,
		global: t.length ? t : void 0
	};
}
var Sn = new Set(["non_field_errors", "detail"]);
function Cn(e) {
	let t = {}, n = [];
	for (let [r, i] of Object.entries(e)) {
		if (Sn.has(r)) {
			n.push(...Q(i));
			continue;
		}
		if (yn(i)) {
			bn(r, i, t);
			continue;
		}
		let e = Q(i);
		e.length && (t[r] = ln(e));
	}
	return !Object.keys(t).length && !n.length ? null : xn(t, n);
}
function wn(e, t) {
	let n = gn(e);
	return n ? Cn(n) : null;
}
function Tn(e, t, n) {
	let r = gn(e);
	if (!r) return null;
	let i = n?.camelCase ?? !0, a = n?.fieldMap, o = {}, s = [];
	n?.includeSummary && (s.push(...Q(r.title)), s.push(...Q(r.message)));
	let c = r.errors;
	if (c && typeof c == "object" && !Array.isArray(c)) for (let [e, t] of Object.entries(c)) {
		let n = a?.[e] ?? (i ? On(e) : e), r = Q(t);
		r.length && (o[n] = ln(r));
	}
	return !Object.keys(o).length && !s.length ? null : xn(o, s);
}
function En(e, t, n) {
	let r = gn(e);
	if (!r) return null;
	let i = {}, a = [], o = n?.fieldMap, s = r.errors;
	if (Array.isArray(s)) for (let e of s) {
		if (!e || typeof e != "object") continue;
		let t = e, n = typeof t.path == "string" && t.path || typeof t.param == "string" && t.param || typeof t.field == "string" && t.field, r = Q(t.msg)[0] ?? Q(t.message)[0];
		r && (n ? Dn(i, o?.[n] ?? n, r) : a.push(r));
	}
	else if (s && typeof s == "object") for (let [e, t] of Object.entries(s)) {
		let n = o?.[e] ?? e, r = Q(t);
		r.length && (i[n] = ln(r));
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
	return a.push(...Q(r.error)), !Object.keys(i).length && !a.length ? null : xn(i, a);
}
function Dn(e, t, n) {
	let r = e[t];
	if (!r) {
		e[t] = n;
		return;
	}
	e[t] = Array.isArray(r) ? [...r, n] : [r, n];
}
function On(e) {
	return e && e.charAt(0).toLowerCase() + e.slice(1);
}
//#endregion
//#region src/data/inMemoryList.ts
function kn(e, t) {
	return e === t || String(e) === String(t);
}
function An(e, t) {
	let n = e.find((e) => kn(e.id, t));
	if (!n) throw Error("Not found");
	return n;
}
function jn(e, t) {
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
function Mn(e, t) {
	return t == null || t === "" ? !0 : Array.isArray(t) ? t.length === 0 ? !0 : Array.isArray(e) ? t.some((t) => e.includes(t)) : t.includes(e) : Array.isArray(e) ? e.includes(t) : typeof t == "string" && typeof e == "string" ? e.toLowerCase().includes(t.toLowerCase()) : e === t;
}
function Nn(e, t) {
	return t ? e.filter((e) => Object.entries(t).every(([t, n]) => Mn(e[t], n))) : e;
}
function Pn(e, t, n) {
	let r = (t - 1) * n;
	return {
		data: e.slice(r, r + n),
		total: e.length
	};
}
function Fn(e, t) {
	let { pagination: n, sort: r, filter: i } = t, a = Nn(e, i);
	if (r) {
		let e = Array.isArray(r) ? r : [r];
		e.length > 0 && e[0]?.field && (a = jn(a, e));
	}
	return n ? Pn(a, n.page, n.perPage) : {
		data: a,
		total: a.length
	};
}
//#endregion
//#region src/data/createMemoryResourceHandlers.ts
function In(e) {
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
			return Fn(t(e.scopeList ? e.scopeList(e.getRows(), n) : e.getRows()), n);
		},
		async getOne(t, n) {
			return { data: An(e.getRows(), t) };
		},
		async create(t) {
			let r = n(t, e.nextId());
			return e.getRows().push(r), { data: r };
		},
		async update({ id: t, data: n }) {
			let i = An(e.getRows(), t), a = r(i, n);
			return Object.assign(i, a), { data: i };
		},
		async delete(t) {
			let n = e.getRows(), r = n.findIndex((e) => kn(e.id, t));
			if (r < 0) return { data: null };
			let [i] = n.splice(r, 1);
			return e.afterDelete?.(i), { data: i };
		}
	};
}
//#endregion
//#region src/data/createRestResourceHandlers.ts
function Ln(e) {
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
function Rn(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function zn(e) {
	let t = Rn(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function Bn(e) {
	let t = Rn(e);
	if (t.length !== 0) return t.map((e) => `${e.field} ${e.order === "DESC" ? "desc" : "asc"}`).join(",");
}
function Vn(e) {
	let t = Rn(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
//#endregion
//#region src/components/AuthAlternateLink.tsx
function Hn({ prompt: e, linkText: t, to: n }) {
	return /* @__PURE__ */ J(W.Paragraph, {
		type: "secondary",
		style: {
			textAlign: "center",
			marginBottom: 0
		},
		children: [
			e,
			" ",
			/* @__PURE__ */ q(f, {
				to: n,
				children: t
			})
		]
	});
}
//#endregion
//#region src/layouts/AuthPageLayout.tsx
function Un({ children: e, brand: t, footer: n, showThemeToolbar: r = !0 }) {
	let { token: i } = G.useToken();
	return /* @__PURE__ */ J(j, {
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
			r ? /* @__PURE__ */ q(j, {
				justify: "flex-end",
				style: {
					flexShrink: 0,
					width: "100%",
					padding: 16,
					background: i.colorBgLayout
				},
				children: /* @__PURE__ */ q(ot, {})
			}) : null,
			t ? /* @__PURE__ */ q("div", {
				style: {
					flexShrink: 0,
					textAlign: "center",
					padding: "0 24px 16px"
				},
				children: t
			}) : null,
			/* @__PURE__ */ q(ct, {
				style: {
					flex: 1,
					minHeight: 0,
					width: "100%",
					background: i.colorBgLayout
				},
				children: /* @__PURE__ */ J(j, {
					vertical: !0,
					align: "center",
					justify: "flex-start",
					style: {
						width: "100%",
						minHeight: "100%",
						padding: "0 24px 24px"
					},
					children: [e, n ? /* @__PURE__ */ q("div", {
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
function Wn({ title: e, description: t, logo: n, brand: r, extraFields: i, showThemeToolbar: a = !0, afterLoginPath: o = "/", alternateAuth: s, footer: c }) {
	let { login: l } = pt(), { labels: u } = Z(), d = e ?? u.signIn, f = t === void 0 ? u.loginDescription : t, p = v();
	return /* @__PURE__ */ q(Un, {
		brand: r ?? n,
		footer: c ?? (s ? /* @__PURE__ */ q(Hn, {
			prompt: s.prompt ?? u.noAccountPrompt,
			linkText: s.linkText,
			to: s.to
		}) : null),
		showThemeToolbar: a,
		children: /* @__PURE__ */ J(T, {
			style: {
				width: "100%",
				maxWidth: 360
			},
			title: d,
			children: [f ? /* @__PURE__ */ q(W.Paragraph, {
				type: "secondary",
				style: { marginTop: 0 },
				children: f
			}) : null, /* @__PURE__ */ J(M, {
				layout: "vertical",
				onFinish: async (e) => {
					await l({
						username: String(e.username ?? ""),
						password: String(e.password ?? ""),
						...e
					}), p(o, { replace: !0 });
				},
				children: [
					/* @__PURE__ */ q(M.Item, {
						name: "username",
						label: u.username,
						rules: [{
							required: !0,
							message: u.required
						}],
						children: /* @__PURE__ */ q(P, { autoComplete: "username" })
					}),
					/* @__PURE__ */ q(M.Item, {
						name: "password",
						label: u.password,
						rules: [{
							required: !0,
							message: u.required
						}],
						children: /* @__PURE__ */ q(P.Password, { autoComplete: "current-password" })
					}),
					i,
					/* @__PURE__ */ q(M.Item, {
						style: { marginBottom: 0 },
						children: /* @__PURE__ */ q(w, {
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
function Gn({ title: e }) {
	return /* @__PURE__ */ q(W.Title, {
		level: 3,
		style: { marginTop: 0 },
		children: e
	});
}
//#endregion
//#region src/components/AppHub.tsx
function Kn({ apps: e, menuItems: t, onAppClick: n, onMenuClick: r, menuSearchPlaceholder: i, className: a, maxWidth: o = 960, loading: s = !1 }) {
	let c = v(), { token: u } = G.useToken(), [f, p] = d(""), { labels: m } = Z(), h = (e) => {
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
	}, _ = f.trim(), y = l(() => t && _ ? wt(t, _) : [], [t, _]), b = !!(t && _);
	return /* @__PURE__ */ J("div", {
		className: a,
		style: {
			width: "100%",
			maxWidth: o,
			marginInline: "auto",
			paddingInline: u.paddingMD
		},
		children: [t?.length && !s ? /* @__PURE__ */ q("div", {
			style: {
				maxWidth: 480,
				margin: "0 auto 24px"
			},
			children: /* @__PURE__ */ q(st, {
				value: f,
				onChange: p,
				placeholder: i ?? m.searchMenusAcrossApps,
				variant: "app"
			})
		}) : null, s ? /* @__PURE__ */ q("div", {
			style: {
				display: "flex",
				justifyContent: "center",
				padding: u.paddingXL
			},
			children: /* @__PURE__ */ q(ie, { size: "large" })
		}) : b ? /* @__PURE__ */ q(te, {
			bordered: !0,
			dataSource: y,
			locale: { emptyText: m.noMenusMatch },
			style: {
				background: u.colorBgContainer,
				borderRadius: u.borderRadiusLG
			},
			renderItem: (e) => {
				let t = e.Icon;
				return /* @__PURE__ */ q(te.Item, {
					style: { cursor: "pointer" },
					onClick: () => g(e),
					children: /* @__PURE__ */ q(te.Item.Meta, {
						avatar: t ? /* @__PURE__ */ q("span", {
							style: {
								fontSize: 20,
								lineHeight: 1
							},
							children: /* @__PURE__ */ q(t, {})
						}) : void 0,
						title: xt(e),
						description: e.group
					})
				});
			}
		}) : /* @__PURE__ */ q(ne, {
			gutter: [16, 16],
			justify: "center",
			children: e.map((e) => {
				let t = e.Icon;
				return /* @__PURE__ */ q(E, {
					xs: 12,
					sm: 8,
					md: 6,
					lg: 4,
					style: { maxWidth: 200 },
					children: /* @__PURE__ */ q(T, {
						hoverable: !0,
						onClick: () => h(e),
						styles: { body: {
							textAlign: "center",
							padding: u.paddingLG
						} },
						children: /* @__PURE__ */ J(H, {
							orientation: "vertical",
							size: "middle",
							children: [t ? /* @__PURE__ */ q("span", {
								style: {
									fontSize: 40,
									lineHeight: 1
								},
								children: /* @__PURE__ */ q(t, {})
							}) : null, /* @__PURE__ */ q(W.Text, {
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
function qn({ hubPath: e = "/", label: t, onClick: n }) {
	let r = v(), { labels: i } = Z();
	return /* @__PURE__ */ q(w, {
		type: "text",
		icon: /* @__PURE__ */ q(Y, {}),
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
function Jn(e) {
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
function Yn(e) {
	return e.length === 0 ? null : e.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function Xn(e) {
	return new Map(e.map((e, t) => [e.field, t + 1]));
}
//#endregion
//#region src/crud/context/ListContext.tsx
var Zn = t(null);
function Qn({ children: e, toggleSort: t, sort: n }) {
	let [r, i] = d([]), o = l(() => new Set(n.map((e) => e.field)), [n]), s = l(() => new Map(n.map((e) => [e.field, e.order])), [n]), c = l(() => Xn(n), [n]), u = a((e) => (i((t) => {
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
	return /* @__PURE__ */ q(Zn.Provider, {
		value: f,
		children: e
	});
}
function $n() {
	let e = o(Zn);
	if (!e) throw Error("Column components must be used within ResourceList");
	return e;
}
function er(e) {
	let { registerColumn: t } = $n();
	s(() => t(e), [t, e]);
}
//#endregion
//#region src/crud/utils/useDebouncedValue.ts
function tr(e, t) {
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
var nr = 300;
function rr(e) {
	if (!(e == null || e === "")) return String(e);
}
function ir({ value: e, onChange: t, placeholder: n, debounceMs: r }) {
	let [i, a] = d(() => e ?? ""), o = tr(i, r);
	return s(() => {
		a(e ?? "");
	}, [e]), s(() => {
		if (r <= 0 || o !== i) return;
		let n = rr(o);
		n !== rr(e) && t(n);
	}, [
		o,
		i,
		r,
		t,
		e
	]), /* @__PURE__ */ q(P, {
		allowClear: !0,
		placeholder: n,
		value: i,
		onChange: (e) => {
			let n = e.target.value;
			a(n), (r <= 0 || n === "") && t(rr(n));
		},
		style: { minWidth: 160 }
	});
}
function ar({ source: e, label: t, placeholder: n, debounceMs: r }) {
	let i = cr(), a = r ?? i?.textFilterDebounceMs ?? 300;
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: r, onChange: i }) => /* @__PURE__ */ q(ir, {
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
var or = t(null);
function sr({ children: e, values: t, setFilterValue: n, clearFilters: r, textFilterDebounceMs: i = 300 }) {
	let [o, s] = d([]), c = a((e) => (s((t) => {
		let n = t.findIndex((t) => t.key === e.key);
		if (n < 0) return [...t, e];
		if (t[n] === e) return t;
		let r = [...t];
		return r[n] = e, r;
	}), () => {
		s((t) => t.filter((t) => t.key !== e.key));
	}), []), u = l(() => ({
		filters: o,
		values: t,
		setFilterValue: n,
		clearFilters: r,
		registerFilter: c,
		textFilterDebounceMs: i
	}), [
		o,
		t,
		n,
		r,
		c,
		i
	]);
	return /* @__PURE__ */ q(or.Provider, {
		value: u,
		children: e
	});
}
function cr() {
	return o(or);
}
function lr(e) {
	let t = cr()?.registerFilter;
	s(() => {
		if (t) return t(e);
	}, [t, e]);
}
//#endregion
//#region src/crud/context/FormContext.tsx
var ur = t(null);
function dr({ children: e, resource: t, isNew: n, disabled: r }) {
	return /* @__PURE__ */ q(ur.Provider, {
		value: {
			resource: t,
			isNew: n,
			disabled: r
		},
		children: e
	});
}
function fr() {
	return o(ur);
}
//#endregion
//#region src/crud/context/FormSectionContext.tsx
var pr = t(null);
function mr({ sourcesRef: e, children: t }) {
	return /* @__PURE__ */ q(pr.Provider, {
		value: e,
		children: t
	});
}
function hr() {
	return o(pr);
}
//#endregion
//#region src/crud/context/PayloadFieldsContext.tsx
var gr = t(null);
function _r({ children: e, fieldsRef: t }) {
	return /* @__PURE__ */ q(gr.Provider, {
		value: t,
		children: e
	});
}
function vr() {
	return o(gr);
}
function yr(e, t = !0) {
	let n = vr();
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
function br(e, t = !0) {
	let n = hr();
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
var xr = t(null);
function Sr({ children: e, registryRef: t }) {
	return /* @__PURE__ */ q(xr.Provider, {
		value: t,
		children: e
	});
}
function Cr() {
	return o(xr);
}
function wr(e, t, n, r, i = !0) {
	let a = Cr();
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
function Tr({ errors: e }) {
	let { labels: t } = Z();
	return e.length ? e.length === 1 ? /* @__PURE__ */ q(x, {
		type: "error",
		title: e[0],
		showIcon: !0,
		style: { marginBottom: 16 }
	}) : /* @__PURE__ */ q(x, {
		type: "error",
		title: t.couldNotSave,
		showIcon: !0,
		style: { marginBottom: 16 },
		description: /* @__PURE__ */ q("ul", {
			style: {
				margin: 0,
				paddingInlineStart: 20
			},
			children: e.map((e) => /* @__PURE__ */ q("li", { children: e }, e))
		})
	}) : null;
}
//#endregion
//#region src/crud/utils/formErrors.ts
function Er(e, t = "Please fix the errors below.") {
	e.warning(t);
}
function Dr(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function Or(e) {
	return Array.isArray(e) ? e.join(", ") : e;
}
function kr(e, t, n) {
	if (t.has(e)) return !0;
	let r = e.match(/^([^.]+)\.(\d+)\.([^.]+)$/);
	if (!r) return !1;
	let [, i, , a] = r;
	return n.get(i)?.sources.includes(a) ?? !1;
}
function Ar(e, t, n) {
	let r = {}, i = [...Dr(e.global)];
	for (let [a, o] of Object.entries(e.fields ?? {})) kr(a, t, n) ? r[a] = o : i.push(Or(o));
	return {
		fieldErrors: r,
		globalErrors: i
	};
}
function jr(e, t) {
	for (let [n, r] of Object.entries(t)) e.setError(n, {
		type: "server",
		message: Or(r)
	});
}
function Mr(e) {
	let t = hn(e);
	if (t && !/application\/json/i.test(t)) return `non-JSON response (Content-Type: ${t})`;
}
async function Nr(e, t, n, r, i) {
	let a = await vn(n);
	if (a != null) {
		let n = e.parseFormError?.({ body: a }, r);
		if (n) {
			let e = new Set(i.payloadFields), r = /* @__PURE__ */ new Map();
			for (let e of i.inlineRegistry) r.set(e.field, e);
			let { fieldErrors: a, globalErrors: o } = Ar(n, e, r);
			if (Object.keys(a).length || o.length) return jr(t, a), {
				handled: !0,
				globalErrors: o
			};
		}
		return {
			handled: !0,
			globalErrors: [pn(a)]
		};
	}
	return mn(n) == null ? {
		handled: !1,
		globalErrors: []
	} : {
		handled: !0,
		globalErrors: [pn(null, { hint: Mr(n) })]
	};
}
//#endregion
//#region src/crud/utils/getFormValue.ts
function Pr(e, t) {
	let n = t.split("."), r = e;
	for (let e of n) {
		if (typeof r != "object" || !r) return;
		r = r[e];
	}
	return r;
}
//#endregion
//#region src/crud/utils/setFormValue.ts
function Fr(e, t, n) {
	let r = t.split("."), i = e;
	for (let e = 0; e < r.length - 1; e++) {
		let t = r[e], n = i[t];
		(typeof n != "object" || !n || Array.isArray(n)) && (i[t] = {}), i = i[t];
	}
	i[r[r.length - 1]] = n;
}
//#endregion
//#region src/crud/utils/buildFormPayload.ts
function Ir(e, t) {
	if (t.length === 0) return { ...e };
	let n = {};
	for (let r of t) {
		let t = Pr(e, r);
		t !== void 0 && Fr(n, r, t);
	}
	return n;
}
//#endregion
//#region src/crud/utils/buildInlineRowsPayload.ts
function Lr(e, t, n) {
	if (!Array.isArray(e)) return [];
	let r = e.map((e) => {
		if (!e || typeof e != "object") return {};
		let n = e, r = {};
		for (let e of t) {
			let t = Pr(n, e);
			t !== void 0 && Fr(r, e, t);
		}
		let i = n.id;
		return i != null && (r.id = i), r;
	});
	return n?.transformRows ? n.transformRows(r) : r;
}
//#endregion
//#region src/crud/utils/hasUploadValues.ts
function Rr(e) {
	return e instanceof Blob ? !0 : Array.isArray(e) ? e.some(Rr) : e && typeof e == "object" ? Object.values(e).some(Rr) : !1;
}
//#endregion
//#region src/crud/utils/uploadReferenceUtils.ts
function zr(e) {
	return /^https?:\/\//i.test(e) || e.startsWith("/media/");
}
function Br(e, t) {
	if (!t) return e;
	if (typeof e == "string") return zr(e) ? void 0 : e;
	if (Array.isArray(e)) return e.map((e) => Br(e, t)).filter((e) => e !== void 0);
	if (e && typeof e == "object" && !(e instanceof Blob)) {
		let n = {};
		for (let [r, i] of Object.entries(e)) {
			let e = Br(i, t);
			e !== void 0 && (n[r] = e);
		}
		return n;
	}
	return e;
}
function Vr(e, t = !0) {
	return Br(e, t);
}
//#endregion
//#region src/crud/utils/toFormData.ts
function Hr(e, t) {
	return /\[[0-9]+\]$/.test(e) ? `${e}${t}` : `${e}.${t}`;
}
function Ur(e, t, n, r) {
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
			if (r.skipExistingUploadUrls && zr(n)) return;
			e.append(t, n);
			return;
		}
		if (Array.isArray(n)) {
			n.forEach((n, i) => {
				Ur(e, `${t}[${i}]`, n, r);
			});
			return;
		}
		if (typeof n == "object") {
			for (let [i, a] of Object.entries(n)) Ur(e, Hr(t, i), a, r);
			return;
		}
		e.append(t, String(n));
	}
}
function Wr(e, t) {
	let n = { skipExistingUploadUrls: t?.skipExistingUploadUrls ?? !0 }, r = new FormData();
	for (let [t, i] of Object.entries(e)) Ur(r, t, i, n);
	return r;
}
//#endregion
//#region src/crud/utils/prepareFormSubmitBody.ts
function Gr(e, t) {
	let n = t?.skipExistingUploadUrls ?? !0;
	return Rr(e) ? Wr(e, t) : Vr(e, n);
}
//#endregion
//#region src/crud/utils/buildResourceFormSubmitBody.ts
function Kr(e, t, n, r) {
	let i = Ir(e, t);
	if (n) for (let t of n) {
		let n = e[t.field], r = t.payloadKey ?? t.field;
		i[r] = Lr(n, t.sources, { transformRows: t.transformRows });
	}
	return Gr(i, r);
}
//#endregion
//#region src/crud/utils/useAbortableEffect.ts
function qr(e, t) {
	s(() => {
		let t = new AbortController();
		return e(t.signal), () => t.abort();
	}, t);
}
//#endregion
//#region src/crud/utils/useFormRecord.ts
function Jr({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, defaultValues: s, enabled: c = !0 }) {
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
			on(e) || o.error(e instanceof Error ? e.message : f.loadFailed);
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
	return qr((e) => {
		if (c) return h(e);
	}, [c, h]), {
		loading: l,
		formVersion: p
	};
}
function Yr({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, modal: s, payloadFieldsRef: c, inlineRegistryRef: l, setGlobalErrors: u, onSuccess: f }) {
	let [p, m] = d(!1), { labels: h } = Z();
	return {
		onSubmit: a(async (a) => {
			u([]), m(!0);
			try {
				let i = Kr(a, Array.from(c.current), l.current.values()), o, u;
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
				let { handled: a, globalErrors: s } = await Nr(e, i, n, {
					resource: t,
					mutation: r ? "create" : "update",
					inlineFieldPaths: Array.from(l.current.keys())
				}, {
					payloadFields: c.current,
					inlineRegistry: l.current.values()
				});
				a ? (u(s), Er(o, h.fixErrorsBelow)) : (u([]), o.error(n instanceof Error ? n.message : h.saveFailed));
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
function Xr({ resource: e, id: t, children: r, defaultValues: i, enabled: a = !0, canSave: o = !0, onCancel: s, cancelHref: c, onSuccess: l, loadingMode: p = "overlay" }) {
	let { labels: m } = Z(), h = t === "new" || !t, g = h ? void 0 : t, _ = tn(), { message: v, modal: y } = S.useApp(), b = u(/* @__PURE__ */ new Set()), x = u(/* @__PURE__ */ new Map()), [C, T] = d([]), E = je({ defaultValues: i }), { loading: D, formVersion: O } = Jr({
		dp: _,
		resource: e,
		id: g,
		isNew: h,
		form: E,
		message: v,
		defaultValues: i,
		enabled: a
	}), { onSubmit: k, saving: A } = Yr({
		dp: _,
		resource: e,
		id: g,
		isNew: h,
		form: E,
		message: v,
		modal: y,
		payloadFieldsRef: b,
		inlineRegistryRef: x,
		setGlobalErrors: T,
		onSuccess: l
	}), j = D || A, ee = () => {
		E.handleSubmit(k, () => {
			Er(v, m.fixErrorsBelow);
		})();
	}, N = /* @__PURE__ */ q(w, {
		disabled: j,
		onClick: c ? void 0 : s,
		children: m.cancel
	}), P = /* @__PURE__ */ q(dr, {
		resource: e,
		isNew: h,
		children: /* @__PURE__ */ q(_r, {
			fieldsRef: b,
			children: /* @__PURE__ */ q(Sr, {
				registryRef: x,
				children: /* @__PURE__ */ J("div", {
					style: { position: "relative" },
					children: [j && p === "overlay" ? /* @__PURE__ */ q("div", {
						style: {
							position: "absolute",
							inset: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							zIndex: 1
						},
						children: /* @__PURE__ */ q(ie, {})
					}) : null, /* @__PURE__ */ n(ke, {
						...E,
						key: O
					}, /* @__PURE__ */ J(M, {
						layout: "vertical",
						onFinish: ee,
						style: p === "overlay" ? {
							opacity: j ? .4 : 1,
							pointerEvents: j ? "none" : void 0
						} : void 0,
						children: [
							/* @__PURE__ */ q(Tr, { errors: C }),
							r,
							/* @__PURE__ */ q(M.Item, {
								style: {
									marginTop: 16,
									marginBottom: 0
								},
								children: /* @__PURE__ */ J(H, { children: [/* @__PURE__ */ q(w, {
									type: "primary",
									htmlType: "submit",
									loading: A,
									disabled: j || !o,
									children: m.save
								}), c ? /* @__PURE__ */ q(f, {
									to: c,
									children: N
								}) : N] })
							})
						]
					}))]
				})
			})
		})
	});
	return D && !A && p === "replace" ? /* @__PURE__ */ q(ie, {}) : P;
}
//#endregion
//#region src/crud/ResourceFormModal.tsx
function Zr({ resource: e, editId: t, onClose: n, children: r, title: i, permissions: a, defaultValues: o, width: s = 560, onSuccess: c }) {
	let l = t === "new", u = t != null, d = vt(), f = i ?? (l ? `New ${e}` : `Edit ${e}`), p = a ? kt(d, a, l ? "add" : "change") : !0;
	return /* @__PURE__ */ q(R, {
		open: u,
		title: f,
		onCancel: n,
		footer: null,
		destroyOnHidden: !0,
		width: s,
		maskClosable: !1,
		children: /* @__PURE__ */ q(S, { children: /* @__PURE__ */ q(Xr, {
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
function Qr({ selectedCount: e, total: t, allPageSelected: n, allMatchingSelected: r, onSelectAllMatching: i, onClearSelection: o, actions: s, onExecute: c, selectedIds: u, running: f = !1 }) {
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
	return /* @__PURE__ */ J(H, {
		wrap: !0,
		style: {
			marginBottom: 16,
			width: "100%"
		},
		align: "center",
		children: [
			/* @__PURE__ */ q(W.Text, {
				type: "secondary",
				children: m("selectedOfTotal", {
					selected: e,
					total: t
				})
			}),
			e > 0 ? /* @__PURE__ */ q(w, {
				type: "link",
				size: "small",
				onClick: o,
				style: { padding: 0 },
				children: p.clearSelection
			}) : null,
			y ? /* @__PURE__ */ J(K, { children: [/* @__PURE__ */ q(W.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ q(w, {
				type: "link",
				size: "small",
				onClick: i,
				style: { padding: 0 },
				children: m("selectAllMatching", { total: t })
			})] }) : null,
			r && t > 0 ? /* @__PURE__ */ J(K, { children: [/* @__PURE__ */ q(W.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ q(W.Text, {
				type: "success",
				children: m("allSelected", { total: t })
			})] }) : null,
			/* @__PURE__ */ q(V, {
				placeholder: p.actionPlaceholder,
				style: { minWidth: 200 },
				options: _,
				value: h,
				onChange: g,
				disabled: e === 0 || f,
				allowClear: !0
			}),
			/* @__PURE__ */ q(w, {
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
//#region src/crud/types.ts
var $r = new Set([
	"page",
	"perPage",
	"sort",
	"create",
	"edit"
]), ei = 1, ti = 10;
function ni(e) {
	if (e.includes(",")) {
		let t = e.split(",").map((e) => e.trim()), n = t.map(Number);
		return n.every((e) => Number.isFinite(e)) ? n : t;
	}
	let t = Number(e);
	return e !== "" && Number.isFinite(t) && String(t) === e ? t : e === "true" ? !0 : e === "false" ? !1 : e;
}
function ri(e) {
	return e == null || e === "" ? null : Array.isArray(e) ? e.length === 0 ? null : e.map(String).join(",") : String(e);
}
function ii(e) {
	let [t, n] = b(), r = l(() => {
		let n = t.get("page"), r = t.get("perPage"), i = n ? Math.max(1, Number(n) || ei) : ei, a = r ? Math.max(1, Number(r) || ti) : ti, o = t.getAll("sort"), s = o.length > 0 ? o.flatMap((e) => Jn(e)) : Jn(t.get("sort")), c = { ...e };
		return t.forEach((e, n) => {
			if ($r.has(n)) return;
			let r = c[n];
			r === void 0 ? t.getAll(n).length > 1 ? c[n] = t.getAll(n).map(ni) : c[n] = ni(e) : c[n] = [...Array.isArray(r) ? r : [r], ni(e)];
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
	}, [n]);
	return [r, l(() => ({
		setPage: (e) => {
			i((t) => {
				e <= 1 ? t.delete("page") : t.set("page", String(e));
			});
		},
		setPerPage: (e) => {
			i((t) => {
				e === ti ? t.delete("perPage") : t.set("perPage", String(e)), t.delete("page");
			});
		},
		setSort: (e) => {
			i((t) => {
				t.delete("sort");
				let n = Yn(e);
				n && t.set("sort", n);
			});
		},
		toggleSort: (e) => {
			i((t) => {
				let n = t.getAll("sort").flatMap((e) => Jn(e)), r = n.findIndex((t) => t.field === e), i;
				i = r < 0 ? [...n, {
					field: e,
					order: "ASC"
				}] : n[r].order === "ASC" ? n.map((e, t) => t === r ? {
					...e,
					order: "DESC"
				} : e) : n.filter((e, t) => t !== r), t.delete("sort");
				let a = Yn(i);
				a && t.set("sort", a);
			});
		},
		setFilter: (e, t) => {
			i((n) => {
				n.delete(e);
				let r = ri(t);
				r != null && n.set(e, r), n.delete("page");
			});
		},
		setFilters: (e) => {
			i((t) => {
				for (let e of [...t.keys()]) $r.has(e) || t.delete(e);
				for (let [n, r] of Object.entries(e)) {
					let e = ri(r);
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
	}), [i])];
}
//#endregion
//#region src/crud/utils/listFilterStorage.ts
var ai = "ding-list-filters:";
function oi(e) {
	return `${ai}${e}`;
}
function si(e) {
	try {
		let t = localStorage.getItem(oi(e));
		if (!t) return null;
		let n = JSON.parse(t);
		return !n || typeof n != "object" || Array.isArray(n) ? null : n;
	} catch {
		return null;
	}
}
function ci(e, t) {
	try {
		localStorage.setItem(oi(e), JSON.stringify(t));
	} catch {}
}
function li(e) {
	return e == null || e === "" ? !1 : Array.isArray(e) ? e.length > 0 : !0;
}
function ui(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) li(r) && (t[n] = r);
	return t;
}
//#endregion
//#region src/crud/ResourceList.tsx
var di = t(null);
function fi() {
	return o(di);
}
function pi(e) {
	return e == null || e === "" ? "—" : String(e);
}
function mi(e, t) {
	if (e.length === 0 || !t.showEdit && !t.showQuickEdit) return e;
	let [n, ...r] = e, i = n.render;
	return [{
		...n,
		render: (e, n, r) => {
			let a = i ? i(e, n, r) : pi(e);
			return t.showEdit ? /* @__PURE__ */ q(f, {
				to: `${t.pathPrefix}/${String(n.id)}`,
				className: "ding-admin-row-edit-link",
				children: a
			}) : /* @__PURE__ */ q(w, {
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
function hi({ resource: e, title: t, pathPrefix: n, newPath: r, editMode: i = "page", formChildren: o, actions: s, rowActions: p, headerExtra: m, bulkActions: h, bulkDelete: g = !0, bulkActionsEnabled: _ = !0, permissions: v, queryState: y, queryActions: b }) {
	let x = tn(), C = vt(), { message: E, modal: D } = S.useApp(), { labels: O, t: k } = Z(), { token: A } = G.useToken(), { columns: j, sortOrders: M, sortPriorities: ee } = $n(), N = u(null), [P, F] = d(), [I, te] = d(!1), [L, R] = d([]), [B, ne] = d(0), [re, V] = d(() => /* @__PURE__ */ new Set()), [ie, ae] = d(!1), oe = r ?? `${n}/new`, ce = kt(C, v, "add"), le = kt(C, v, "change"), U = kt(C, v, "delete"), Y = le && (i === "page" || i === "both") && s?.edit !== !1, ue = le && (i === "modal" || i === "both") && s?.quickEdit !== !1, de = U && s?.delete !== !1, me = Y || ue || de || p, he = a(() => {
		V(/* @__PURE__ */ new Set());
	}, []), ge = l(() => {
		if (!_) return [];
		let t = [];
		return g && U && t.push({
			key: "__delete",
			label: O.deleteSelected,
			confirm: (e) => k("confirmDeleteSelected", { count: e.length }),
			execute: async (t, { reload: n, clearSelection: r }) => {
				await Promise.all(t.map((t) => x.delete(e, t))), r(), n(), E.success(k("deletedCount", { count: t.length }));
			}
		}), [...t, ...h ?? []];
	}, [
		_,
		g,
		U,
		h,
		x,
		e,
		E,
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
	let ye = L.length > 0 && L.every((e) => re.has(e.id)), be = B > 0 && ve >= B, xe = l(() => L.filter((e) => re.has(e.id)).map((e) => e.id), [L, re]), Se = a((e) => {
		V((t) => {
			let n = new Set(t), r = L.map((e) => e.id);
			for (let t of r) e.includes(t) || n.delete(t);
			for (let t of e) n.add(t);
			return n;
		});
	}, [L]), Ce = a(async () => {
		if (!(B <= 0)) {
			ae(!0);
			try {
				let t = y.sort.length === 0 ? void 0 : y.sort.length === 1 ? y.sort[0] : y.sort, n = await x.getList(e, {
					pagination: {
						page: 1,
						perPage: B
					},
					sort: t,
					filter: y.filter
				});
				V(new Set(n.data.map((e) => e.id)));
			} catch (e) {
				E.error(e instanceof Error ? e.message : O.loadFailed);
			} finally {
				ae(!1);
			}
		}
	}, [
		x,
		e,
		B,
		y.sort,
		y.filter,
		E,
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
		te(!0);
		try {
			let n = await x.getList(e, {
				...Te,
				signal: t
			});
			if (t?.aborted) return;
			R(n.data), ne(n.total);
		} catch (e) {
			on(e) || E.error(e instanceof Error ? e.message : O.loadFailed);
		} finally {
			t?.aborted || te(!1);
		}
	}, [
		x,
		e,
		Te,
		E,
		O
	]);
	qr((e) => X(e), [X]);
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
		ae(!0);
		try {
			await e.execute(t, Ee);
		} catch (e) {
			E.error(e instanceof Error ? e.message : O.actionFailed);
		} finally {
			ae(!1);
		}
	}, [
		Ee,
		D,
		E,
		O
	]), Oe = a(async (t) => {
		if (U && await new Promise((e) => {
			D.confirm({
				title: O.confirmDeleteOne,
				okType: "danger",
				onOk: () => e(!0),
				onCancel: () => e(!1)
			});
		})) try {
			await x.delete(e, t.id), E.success(O.deleted), X();
		} catch (e) {
			E.error(e instanceof Error ? e.message : O.deleteFailed);
		}
	}, [
		U,
		x,
		e,
		X,
		E,
		D,
		O
	]), ke = l(() => {
		let e = j.map((e) => {
			let t = e.buildColumn();
			if (e.sortable) {
				let n = M.get(e.source), r = ee.get(e.source), i = n === "ASC" ? "ascend" : n === "DESC" ? "descend" : void 0, a = i == null ? void 0 : /* @__PURE__ */ J("span", {
					style: {
						display: "inline-flex",
						alignItems: "center",
						gap: 2,
						marginInlineStart: 4,
						color: "var(--ant-color-primary)"
					},
					children: [r == null ? null : /* @__PURE__ */ q("span", {
						style: {
							fontSize: 11,
							fontWeight: 600,
							lineHeight: 1,
							minWidth: 10,
							textAlign: "center"
						},
						children: r
					}), q(i === "ascend" ? pe : fe, { style: { fontSize: 11 } })]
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
		if (!me) return mi(e, {
			showEdit: Y,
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
			render: (e, r) => /* @__PURE__ */ J(H, {
				size: "small",
				wrap: !0,
				children: [
					Y ? /* @__PURE__ */ q(f, {
						to: `${n}/${String(r.id)}`,
						children: O.edit
					}) : null,
					ue ? /* @__PURE__ */ q(w, {
						type: "link",
						size: "small",
						style: { padding: 0 },
						onClick: () => b.openEditModal(r.id),
						children: i === "both" ? O.quickEdit : O.edit
					}) : null,
					de ? /* @__PURE__ */ q(w, {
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
		return mi([...e, r], {
			showEdit: Y,
			showQuickEdit: ue,
			pathPrefix: n,
			openEditModal: b.openEditModal
		});
	}, [
		j,
		me,
		Y,
		ue,
		de,
		i,
		n,
		Oe,
		M,
		ee,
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
	return /* @__PURE__ */ J(K, { children: [/* @__PURE__ */ J(T, {
		title: /* @__PURE__ */ q(W.Title, {
			level: 5,
			style: { margin: 0 },
			children: t
		}),
		extra: m || ce ? /* @__PURE__ */ J(H, { children: [m, ce ? i === "modal" || i === "both" ? /* @__PURE__ */ J(K, { children: [i === "both" ? /* @__PURE__ */ q(f, {
			to: oe,
			children: /* @__PURE__ */ q(w, { children: O.newPage })
		}) : null, /* @__PURE__ */ q(w, {
			type: "primary",
			onClick: () => b.openCreateModal(),
			children: O.new
		})] }) : /* @__PURE__ */ q(f, {
			to: oe,
			children: /* @__PURE__ */ q(w, {
				type: "primary",
				children: O.new
			})
		}) : null] }) : null,
		children: [_e ? /* @__PURE__ */ q(Qr, {
			selectedCount: ve,
			total: B,
			allPageSelected: ye,
			allMatchingSelected: be,
			onSelectAllMatching: () => void Ce(),
			onClearSelection: he,
			actions: ge,
			onExecute: De,
			selectedIds: [...re],
			running: ie || I
		}) : null, /* @__PURE__ */ J("div", {
			ref: N,
			className: "ding-admin-resource-list-table",
			style: {
				"--ding-scroll-thumb": A.colorTextQuaternary,
				"--ding-scroll-thumb-hover": A.colorTextTertiary
			},
			children: [/* @__PURE__ */ q(se, {
				rowKey: "id",
				loading: I,
				columns: ke,
				dataSource: L,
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
			}), /* @__PURE__ */ q("div", {
				className: "ding-admin-resource-list-pagination",
				children: /* @__PURE__ */ q(z, {
					current: y.page,
					pageSize: y.perPage,
					total: B,
					showSizeChanger: !0,
					onChange: Ae
				})
			})]
		})]
	}), je ? /* @__PURE__ */ q(Zr, {
		resource: e,
		editId: y.createModal ? "new" : y.editId,
		onClose: () => {
			b.closeModal(), X();
		},
		children: o
	}) : null] });
}
function gi({ resource: e, title: t, pathPrefix: n, newPath: r, staticFilter: i, textFilterDebounceMs: o, editMode: c = "page", syncQueryParams: u = !0, children: d, formChildren: f, actions: p, rowActions: m, headerExtra: h, bulkActions: g, bulkDelete: v, bulkActionsEnabled: y, permissions: b }) {
	let [x, S] = ii(i), { pathname: C } = _(), w = l(() => {
		if (!u) return i ?? {};
		let e = {};
		for (let [t, n] of Object.entries(x.filter)) i && t in i || (e[t] = n);
		return e;
	}, [
		x.filter,
		i,
		u
	]), T = a((e, t) => {
		if (!u) return;
		let n = { ...w };
		t == null || t === "" || Array.isArray(t) && t.length === 0 ? delete n[e] : n[e] = t, ci(C, ui(n)), S.setFilter(e, t);
	}, [
		u,
		S,
		w,
		C
	]), E = a(() => {
		u && (ci(C, {}), S.setFilters({}));
	}, [
		u,
		S,
		C
	]);
	s(() => {
		if (!u) return;
		if (Object.keys(ui(w)).length > 0) {
			ci(C, ui(w));
			return;
		}
		let e = si(C);
		e && Object.keys(ui(e)).length > 0 && S.setFilters(ui(e));
	}, [u, C]);
	let D = l(() => ({
		filterValues: w,
		setFilterValue: T
	}), [w, T]);
	return /* @__PURE__ */ q(di.Provider, {
		value: D,
		children: /* @__PURE__ */ q(sr, {
			values: w,
			setFilterValue: T,
			clearFilters: E,
			textFilterDebounceMs: o,
			children: /* @__PURE__ */ q(Qn, {
				toggleSort: S.toggleSort,
				sort: x.sort,
				children: /* @__PURE__ */ J("div", {
					className: "ding-admin-resource-list-root",
					children: [d, /* @__PURE__ */ q(hi, {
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
function _i() {
	let e = cr(), { labels: t } = Z();
	if (!e || e.filters.length === 0) return null;
	let n = Object.values(e.values).some(li);
	return /* @__PURE__ */ J(H, {
		wrap: !0,
		size: "middle",
		style: { marginBottom: 16 },
		align: "end",
		children: [e.filters.map((t) => /* @__PURE__ */ J(H, {
			orientation: "vertical",
			size: 2,
			children: [t.label ? /* @__PURE__ */ q(W.Text, {
				type: "secondary",
				style: { fontSize: 12 },
				children: t.label
			}) : null, t.render({
				value: e.values[t.source],
				onChange: (n) => e.setFilterValue(t.source, n)
			})]
		}, t.key)), n ? /* @__PURE__ */ q(w, {
			type: "link",
			onClick: e.clearFilters,
			style: { paddingInline: 0 },
			children: t.clearFilters
		}) : null]
	});
}
function vi({ children: e }) {
	return /* @__PURE__ */ J(K, { children: [e, /* @__PURE__ */ q(_i, {})] });
}
//#endregion
//#region src/crud/ResourceForm.tsx
function yi({ resource: e, title: t, listPath: n, children: r, defaultValues: i, onSaved: a, stayOnPage: o, permissions: c }) {
	let { labels: l } = Z(), u = Ye(), { id: d } = y(), p = d === "new" || !d, m = vt(), h = v(), { token: g } = G.useToken();
	s(() => {
		c && (kt(m, c, p ? "add" : "change") || h(n, { replace: !0 }));
	}, [
		c,
		p,
		m,
		h,
		n
	]);
	let _ = c ? kt(m, c, p ? "add" : "change") : !0;
	return /* @__PURE__ */ q(T, {
		title: /* @__PURE__ */ J(H, { children: [/* @__PURE__ */ J(f, {
			to: n,
			style: { color: g.colorText },
			children: [
				q(u ? de : ue, {}),
				" ",
				l.back
			]
		}), /* @__PURE__ */ q(W.Title, {
			level: 5,
			style: { margin: 0 },
			children: t
		})] }),
		children: /* @__PURE__ */ q(Xr, {
			resource: e,
			id: d,
			defaultValues: i,
			canSave: _,
			cancelHref: n,
			onCancel: () => h(n),
			onSuccess: (e) => {
				a?.(e), o || h(n);
			},
			children: r
		})
	});
}
//#endregion
//#region src/crud/HiddenSources.tsx
var bi = t(/* @__PURE__ */ new Set());
function xi(e, t, n) {
	return !!t || n.has(e);
}
function Si() {
	return o(bi);
}
function Ci({ sources: e, children: t }) {
	let n = l(() => e instanceof Set ? e : new Set(e), [e]);
	return n.size === 0 ? t : /* @__PURE__ */ q(bi.Provider, {
		value: n,
		children: t
	});
}
//#endregion
//#region src/crud/utils/nestedFieldPath.ts
function wi(e, t, n) {
	return `${e}.${t}.${n}`;
}
//#endregion
//#region src/crud/InlineFormSet.tsx
function Ti(e, t) {
	let n = {};
	for (let r of e) Fr(n, r, t ? Pr(t, r) : void 0);
	return n;
}
function Ei(e, t, n) {
	let { control: r } = Me(), { fields: i, append: a, remove: o } = Ae({
		control: r,
		name: e,
		keyName: "rowKey"
	});
	return {
		fields: i,
		remove: o,
		appendEmpty: () => a(Ti(t, n))
	};
}
function Di({ field: e, label: t, payloadKey: n, transformRows: r, columns: i, defaultRow: a }) {
	let { labels: o } = Z(), s = l(() => i.map((e) => e.source), [i]), { fields: c, remove: u, appendEmpty: d } = Ei(e, s, a);
	yr(e), wr(e, s, n, r);
	let f = l(() => i.map((t) => ({
		title: t.label ?? t.source,
		key: t.source,
		width: t.width,
		onHeaderCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		onCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		render: (n, r, i) => t.cell({
			name: wi(e, i, t.source),
			index: i,
			field: e
		})
	})), [i, e]);
	return /* @__PURE__ */ J("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ q(W.Title, {
				level: 5,
				children: t ?? o.relatedItems
			}),
			/* @__PURE__ */ q(se, {
				size: "small",
				pagination: !1,
				scroll: { x: "max-content" },
				dataSource: c.map((e) => ({
					...e,
					key: e.rowKey
				})),
				columns: [...f, {
					title: "",
					key: "__remove",
					width: 80,
					render: (e, t, n) => /* @__PURE__ */ q(w, {
						type: "link",
						danger: !0,
						size: "small",
						onClick: () => u(n),
						children: o.remove
					})
				}]
			}),
			/* @__PURE__ */ q(w, {
				type: "dashed",
				style: { marginTop: 8 },
				onClick: d,
				children: o.addRow
			})
		]
	});
}
function Oi({ field: e, label: t, payloadKey: n, transformRows: r, sources: i, renderRow: a, getCardTitle: o, footer: s, defaultRow: c }) {
	let { labels: l, t: u } = Z(), { fields: d, remove: f, appendEmpty: p } = Ei(e, i, c);
	return yr(e), wr(e, i, n, r), /* @__PURE__ */ J("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ q(W.Title, {
				level: 5,
				children: t ?? l.relatedItems
			}),
			/* @__PURE__ */ q(H, {
				orientation: "vertical",
				size: "middle",
				style: { width: "100%" },
				children: d.map((t, n) => {
					let r = {
						field: e,
						index: n,
						name: (t) => wi(e, n, t)
					};
					return /* @__PURE__ */ q(T, {
						size: "small",
						title: o?.(r) ?? u("itemNumber", { number: n + 1 }),
						extra: /* @__PURE__ */ q(w, {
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
			/* @__PURE__ */ q(w, {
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
function ki(e, t, n) {
	for (let r of e) if (t(r, n).invalid) return !0;
	return !1;
}
function Ai(e) {
	let t = u([]);
	for (; t.current.length < e;) t.current.push({ current: /* @__PURE__ */ new Set() });
	return t.current.length > e && (t.current.length = e), t.current;
}
function ji(e, t) {
	let { control: n, getFieldState: r, setFocus: i } = Me(), a = Ne({ control: n }), o = u(0), c = u(0);
	s(() => {
		if (a.submitCount === 0) return;
		let n = Object.keys(a.errors).length, s = a.submitCount !== o.current, l = !s && n > 0 && c.current === 0;
		if (o.current = a.submitCount, c.current = n, !s && !l || n === 0) return;
		let u = e.findIndex((e) => ki(e.current, r, a));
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
function Mi(e) {
	return null;
}
function Ni(e) {
	return i(e) && e.type === Mi;
}
function Pi({ children: t, defaultActiveKey: n, activeKey: r, onChange: i, ...o }) {
	let { token: s } = G.useToken(), c = l(() => e.toArray(t).filter(Ni).map((e, t) => ({
		key: e.key ?? String(t),
		label: e.props.label,
		disabled: e.props.disabled,
		children: e.props.children
	})), [t]), u = Ai(c.length), f = r !== void 0, [p, m] = d(() => n ?? c[0]?.key ?? "0"), h = f ? r : p, g = a((e) => {
		f || m(e), i?.(e);
	}, [f, i]);
	ji(u, a((e) => {
		let t = c[e]?.key;
		t != null && g(t);
	}, [g, c]));
	let { control: _, getFieldState: v } = Me(), y = Ne({ control: _ });
	return /* @__PURE__ */ q(ce, {
		destroyOnHidden: !1,
		items: l(() => c.map((e, t) => {
			let n = ki(u[t].current, v, y);
			return {
				key: e.key,
				label: n ? /* @__PURE__ */ q("span", {
					style: { color: s.colorError },
					children: e.label
				}) : e.label,
				disabled: e.disabled,
				children: /* @__PURE__ */ q(mr, {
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
function Fi(e) {
	return null;
}
function Ii(e) {
	return i(e) && e.type === Fi;
}
function Li({ children: t, initialStep: n = 0, showNavigation: r = !0, allowStepSelect: i = !1, stepsStyle: o, navigationStyle: s, size: c, direction: u, type: f, status: p }) {
	let { labels: m } = Z(), h = l(() => e.toArray(t).filter(Ii), [t]), g = Ai(h.length), [_, v] = d(n), y = h.length - 1;
	ji(g, v);
	let { control: b, getFieldState: x } = Me(), S = Ne({ control: b }), C = l(() => h.map((e, t) => {
		let n = ki(g[t].current, x, S);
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
	]), T = a((e) => {
		v(e);
	}, []);
	return /* @__PURE__ */ J(K, { children: [
		/* @__PURE__ */ q(ae, {
			current: _,
			items: C,
			style: {
				marginBottom: 24,
				...o
			},
			onChange: i ? T : void 0,
			size: c,
			direction: u,
			type: f,
			status: p
		}),
		h.map((e, t) => /* @__PURE__ */ q("div", {
			style: { display: _ === t ? void 0 : "none" },
			children: /* @__PURE__ */ q(mr, {
				sourcesRef: g[t],
				children: e.props.children
			})
		}, e.key ?? String(t))),
		r && h.length > 1 ? /* @__PURE__ */ J(H, {
			style: {
				marginTop: 16,
				...s
			},
			children: [/* @__PURE__ */ q(w, {
				disabled: _ === 0,
				onClick: () => v((e) => e - 1),
				children: m.previous
			}), /* @__PURE__ */ q(w, {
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
function Ri(e, t) {
	return t == null || t === e;
}
//#endregion
//#region src/crud/fields/FieldWrapper.tsx
function $({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, children: s }) {
	let c = t ?? e, l = Ri(e, t), u = xi(e, o, Si()), { control: d } = Me(), f = fr(), p = a ? void 0 : n ?? e, m = n ?? e, { t: h } = Z();
	return yr(e, l), br(e, l), u ? /* @__PURE__ */ q(Oe, {
		name: c,
		control: d,
		render: () => /* @__PURE__ */ q(K, {})
	}) : /* @__PURE__ */ q(Oe, {
		name: c,
		control: d,
		rules: {
			required: r ? h("fieldRequired", { field: String(m) }) : !1,
			...i
		},
		render: ({ field: e, fieldState: t }) => /* @__PURE__ */ q(M.Item, {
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
function zi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(P, {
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
function Bi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c, rows: l = 4, maxLength: u, showCount: d, autoSize: f }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(P.TextArea, {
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
function Vi({ source: e, name: t, label: n, required: r, rules: i, min: a, max: o, step: s, inputStyle: c, hideLabel: l, hidden: u }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: l,
		hidden: u,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(F, {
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
function Hi({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, disabled: s }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ q(oe, {
			checked: !!e,
			onChange: t,
			disabled: n || s
		})
	});
}
//#endregion
//#region src/crud/utils/parseDayjsValue.ts
var Ui = /* @__PURE__ */ We((/* @__PURE__ */ He(((e, t) => {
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
Fe.extend(Ui.default);
function Wi(e, t) {
	if (e == null || e === "") return null;
	if (Fe.isDayjs(e)) return e;
	let n = Fe(String(e), t, !0);
	return n.isValid() ? n : Fe(String(e)).isValid() ? Fe(String(e)) : null;
}
//#endregion
//#region src/crud/fields/DateField.tsx
var Gi = "YYYY-MM-DD", Ki = `${Gi} HH:mm:ss`, qi = [
	Gi,
	Ki,
	"YYYY-MM-DDTHH:mm:ss",
	"YYYY-MM-DDTHH:mm:ssZ"
];
function Ji({ source: e, name: t, label: n, required: r, rules: i, showTime: a, hideLabel: o, hidden: s }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: o,
		hidden: s,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(O, {
			value: Wi(e, a ? [...qi, Ki] : qi),
			onChange: (e) => t(e ? e.format(a ? Ki : Gi) : null),
			onBlur: n,
			showTime: a,
			disabled: r,
			format: a ? Ki : Gi,
			style: { width: "100%" }
		})
	});
}
//#endregion
//#region src/crud/fields/DateTimeField.tsx
function Yi(e) {
	return /* @__PURE__ */ q(Ji, {
		showTime: !0,
		...e
	});
}
//#endregion
//#region src/crud/fields/TimeField.tsx
var Xi = "HH:mm:ss", Zi = [
	Xi,
	"HH:mm",
	"H:mm:ss",
	"H:mm"
];
function Qi({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, format: s = Xi }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(le, {
			value: Wi(e, Zi),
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
function $i({ source: e, name: t, label: n, required: r, rules: i, choices: a, mode: o, hideLabel: s, hidden: c }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ q(V, {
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
function ea({ source: e, name: t, label: n, required: r, rules: i, autoComplete: a, hideLabel: o, hidden: s }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: o,
		hidden: s,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ q(P.Password, {
			value: e,
			onChange: (e) => t(e.target.value),
			onBlur: n,
			disabled: r,
			autoComplete: a
		})
	});
}
function ta({ source: e, name: t, label: n, required: r, rules: i, confirmSource: a, confirmLabel: o, autoComplete: s = "new-password", hideLabel: c, hidden: l }) {
	let u = Pe({
		name: t ?? e,
		disabled: !a
	}), { labels: d } = Z();
	return a ? /* @__PURE__ */ J(K, { children: [/* @__PURE__ */ q(ea, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		autoComplete: s,
		hideLabel: c,
		hidden: l
	}), /* @__PURE__ */ q(ea, {
		source: a,
		label: o ?? d.confirmPassword,
		required: r,
		autoComplete: s,
		hideLabel: c,
		rules: { validate: (e) => !u || e === u || d.passwordsDoNotMatch },
		hidden: l
	})] }) : /* @__PURE__ */ q(ea, {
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
function na(e, t) {
	return typeof e == "object" && !!e && !Array.isArray(e) && t in e;
}
function ra(e, t) {
	if (!(e == null || e === "")) {
		if (na(e, t)) {
			let n = e[t];
			return typeof n == "string" || typeof n == "number" ? n : void 0;
		}
		if (typeof e == "string" || typeof e == "number") return e;
	}
}
function ia(e, t) {
	return Array.isArray(e) ? e.map((e) => ra(e, t)).filter((e) => e != null) : [];
}
function aa(e, t) {
	return e == null ? [] : (Array.isArray(e) ? e : [e]).filter((e) => e != null && e !== "").map((e) => na(e, t) ? e[t] : e);
}
function oa(e, t, n) {
	let r = [];
	if (t != null && (Array.isArray(t) ? r.push(...t.filter((e) => na(e, n))) : na(t, n) && r.push(t)), e == null) return r;
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) na(e, n) && r.push(e);
	return r;
}
function sa(e, t) {
	return typeof t == "function" ? t(e) : String(e[t] ?? "");
}
function ca(e, t, n) {
	return e.map((e) => ({
		label: sa(e, t),
		value: e[n],
		record: e
	}));
}
function la(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.value, t);
	for (let e of t) n.set(e.value, e);
	return Array.from(n.values());
}
function ua(e, t) {
	return e.filter((e) => !t.some((t) => t.value === e));
}
function da(e, t, n) {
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
function fa(e, t) {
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
function pa(e, t, n = []) {
	return la(n, e.filter((e) => t.some((t) => e.value === t)));
}
//#endregion
//#region src/crud/utils/resolveLabelSourcePath.ts
function ma(e, t, n) {
	if (e.includes(".")) return e;
	let r = t || n, i = r.lastIndexOf(".");
	return i === -1 ? e : `${r.slice(0, i)}.${e}`;
}
//#endregion
//#region src/crud/utils/useFormPathValue.ts
function ha(e) {
	let { control: t, getValues: n } = Me(), r = Pe({ control: t });
	if (e) return Pr(r && Object.keys(r).length > 0 ? r : n(), e);
}
function ga(e = {}) {
	let t = e.popupMatchSelectWidth ?? !1;
	return t === !1 ? {
		popupMatchSelectWidth: !1,
		styles: { popup: { root: { minWidth: e.popupMinWidth ?? 360 } } }
	} : { popupMatchSelectWidth: t };
}
//#endregion
//#region src/crud/utils/referenceSelectNotFoundContent.tsx
function _a(e) {
	return e ? /* @__PURE__ */ q(ie, { size: "small" }) : void 0;
}
//#endregion
//#region src/crud/utils/referenceSelectSelectedProps.ts
function va(e, t, n) {
	return {
		loading: e || t,
		disabled: !!(n || t)
	};
}
function ya(e, t, n) {
	return e ? n : t;
}
//#endregion
//#region src/crud/utils/useChoices.ts
var ba = 20, xa = 300, Sa = /* @__PURE__ */ new Map(), Ca = /* @__PURE__ */ new Map();
function wa(e, t) {
	return typeof e == "function" ? `fn:${t ?? ""}` : Array.isArray(e) ? `static:${e.length}` : `res:${e.resource}:${JSON.stringify(e.filter ?? {})}:${t ?? ""}`;
}
async function Ta(e, t, n, r, i) {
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
			perPage: ba
		}
	})).data.map((e) => ({
		label: sa(e, n),
		value: e[r],
		record: e
	}));
}
function Ea(e, t, n, r, i, a) {
	let o = wa(e, i);
	if (a) {
		let e = Sa.get(o);
		if (e && !i) return Promise.resolve(e);
	}
	let s = Ca.get(o);
	if (s) return s;
	let c = Ta(e, t, n, r, i).then((e) => (a && !i && Sa.set(o, e), e)).finally(() => {
		Ca.delete(o);
	});
	return Ca.set(o, c), c;
}
function Da(e, t, n = "name", r = "id", i, o = {}) {
	let c = tr(i, i ? xa : 0), { lazy: f = !1, active: p = !1, selectedValues: m, selectedRecords: h, selectedLabels: g, fetchSelected: _ = !0, cache: v } = o, y = v ?? !f, b = tn(), x = l(() => {
		if (e) return e;
		if (t) return {
			resource: t,
			filter: c ? { q: c } : void 0
		};
	}, [
		e,
		t,
		c
	]), S = x ? wa(x, c) : void 0, C = l(() => aa(m, r), [m, r]), w = l(() => ca(oa(m, h, r), n, r), [
		m,
		h,
		n,
		r
	]), T = u(/* @__PURE__ */ new Map()), E = l(() => (T.current = da(C, g, T.current), fa(C, T.current)), [C, g]), D = l(() => la(w, E), [w, E]), O = !!(x && (!f || p || Array.isArray(x))), [k, A] = d(() => D.length ? D : !S || c || f || !y ? [] : Sa.get(S) ?? []), [j, M] = d(() => O ? !y || !S || c ? !!x : !Sa.has(S) : !1), [ee, N] = d(() => !!(_ && t && ua(C, D).length)), P = u(k);
	P.current = k;
	let F = u(C);
	F.current = C;
	let I = u(0);
	s(() => {
		D.length && A((e) => la(e, D));
	}, [D]);
	let te = a(async () => {
		let e = ++I.current, t = () => e === I.current;
		if (!x || !O) {
			!x && t() && A(D), t() && M(!1);
			return;
		}
		if (y) {
			let e = wa(x, c), t = Sa.get(e);
			if (t && !c) {
				A((e) => la(pa(e, F.current, D), t)), M(!1);
				return;
			}
		}
		M(!0), f && A((e) => pa(e, F.current, D));
		try {
			let e = await Ea(x, b, n, r, c, y);
			if (!t()) return;
			A((t) => la(pa(t, F.current, D), e));
		} catch {
			if (!t()) return;
			!C.length && !D.length ? A([]) : f && A((e) => pa(e, F.current, D));
		} finally {
			t() && M(!1);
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
		te();
	}, [te]), s(() => {
		f && !p && !i && (A((e) => pa(e, C, D)), M(!1));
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
		let e = ua(C, la(D, P.current));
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
					label: sa(e, n),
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
				return t.length ? la(e, t) : e;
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
	let L = a((e) => k.find((t) => t.value === e)?.label ?? String(e ?? "—"), [k]);
	return {
		options: k,
		loading: j,
		selectedLoading: ee,
		labelForValue: L,
		labelsForValues: a((e) => e?.length ? e.map((e) => L(e)).join(", ") : "—", [L]),
		optionForValue: a((e) => k.find((t) => t.value === e), [k]),
		reload: te
	};
}
//#endregion
//#region src/crud/fields/ReferenceInputActions.tsx
function Oa({ reference: e, referenceForm: t, referencePermissions: n, referenceTitle: r, referenceDefaultValues: i, referenceModalWidth: a, selectedId: o, disabled: s, onCreated: c, onUpdated: l }) {
	let { labels: u, t: f } = Z(), p = vt(), m = r ?? e, h = m ?? u.record, g = !!(e && t) && kt(p, n, "add"), _ = !!(e && t && o != null && o !== "") && kt(p, n, "change"), [v, y] = d(null);
	return !g && !_ ? null : /* @__PURE__ */ J(K, { children: [/* @__PURE__ */ J(H, {
		size: 4,
		children: [g ? /* @__PURE__ */ q(U, {
			title: f("addRecord", { title: String(h) }),
			children: /* @__PURE__ */ q(w, {
				type: "default",
				icon: /* @__PURE__ */ q(Ce, {}),
				disabled: s,
				"aria-label": f("addRecord", { title: String(h) }),
				onClick: () => y("new")
			})
		}) : null, _ ? /* @__PURE__ */ q(U, {
			title: f("editRecord", { title: String(h) }),
			children: /* @__PURE__ */ q(w, {
				type: "default",
				icon: /* @__PURE__ */ q(_e, {}),
				disabled: s,
				"aria-label": f("editRecord", { title: String(h) }),
				onClick: () => y(String(o))
			})
		}) : null]
	}), e && t && v != null ? /* @__PURE__ */ q(Zr, {
		resource: e,
		editId: v,
		onClose: () => y(null),
		title: v === "new" ? `New ${m ?? e}` : `Edit ${m ?? e}`,
		permissions: n,
		defaultValues: v === "new" ? i : void 0,
		width: a,
		onSuccess: (e) => {
			let t = e;
			v === "new" ? c?.(t) : l?.(t);
		},
		children: t
	}) : null] });
}
//#endregion
//#region src/crud/fields/ReferenceField.tsx
function ka({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, disabled: a, inputStyle: o, onValueChange: s, lazy: c = !0, fetchSelected: u = !0, value: f, onChange: p, fieldName: m, selectedRecords: h, selectedLabels: g, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let [T, E] = d(), [D, O] = d(!1), k = D || !!T, A = ra(f, r), { options: j, loading: M, selectedLoading: ee, optionForValue: N, reload: P } = Da(t, e, n, r, i ? T : void 0, {
		lazy: c,
		active: k,
		selectedValues: f,
		selectedRecords: h,
		selectedLabels: g,
		fetchSelected: u
	}), F = va(M, ee, a), I = l(() => j.map((e) => ({
		label: e.label,
		value: e.value
	})), [j]), te = (e) => {
		let t = e[r];
		p(t), s?.(t, {
			label: sa(e, n),
			value: t,
			record: e
		}, { name: m }), P();
	}, L = /* @__PURE__ */ q(V, {
		...ga({
			popupMatchSelectWidth: C,
			popupMinWidth: w
		}),
		value: ya(ee, A, void 0),
		onChange: (e) => {
			let t = e ?? null;
			p(t), s?.(t, N(e), { name: m });
		},
		options: I,
		loading: F.loading,
		notFoundContent: _a(F.loading),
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
	return S ? /* @__PURE__ */ J("div", {
		style: {
			display: "flex",
			gap: 8,
			width: "100%",
			alignItems: "flex-start"
		},
		children: [/* @__PURE__ */ q("div", {
			style: {
				flex: 1,
				minWidth: 0
			},
			children: L
		}), /* @__PURE__ */ q(Oa, {
			reference: e,
			referenceForm: _,
			referencePermissions: v,
			referenceTitle: y,
			referenceDefaultValues: b,
			referenceModalWidth: x,
			selectedId: A,
			disabled: F.disabled,
			onCreated: te,
			onUpdated: () => void P()
		})]
	}) : L;
}
function Aa({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, disabled: u, hideLabel: d, hidden: f, inputStyle: p, onValueChange: m, lazy: h = !0, recordSource: g, labelSource: _, fetchSelected: v = !0, referenceForm: y, referencePermissions: b, referenceTitle: x, referenceDefaultValues: S, referenceModalWidth: C, referenceActions: w = !0, popupMatchSelectWidth: T, popupMinWidth: E }) {
	let D = ha(g), O = ha(_ ? ma(_, t, e) : void 0);
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: d,
		hidden: f,
		children: ({ value: e, onChange: t, disabled: n, name: s }) => /* @__PURE__ */ q(ka, {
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
function ja({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, lazy: a = !0, fetchSelected: o = !0, value: s, onChange: c, disabled: u, selectedRecords: f, selectedLabels: p, referenceForm: m, referencePermissions: h, referenceTitle: g, referenceDefaultValues: _, referenceModalWidth: v, referenceActions: y = !0, popupMatchSelectWidth: b, popupMinWidth: x }) {
	let [S, C] = d(), [w, T] = d(!1), E = w || !!S, D = ia(s, r), { options: O, loading: k, selectedLoading: A, reload: j } = Da(t, e, n, r, i ? S : void 0, {
		lazy: a,
		active: E,
		selectedValues: s,
		selectedRecords: f,
		selectedLabels: p,
		fetchSelected: o
	}), M = va(k, A, u), ee = l(() => O.map((e) => ({
		label: e.label,
		value: e.value
	})), [O]), N = /* @__PURE__ */ q(V, {
		...ga({
			popupMatchSelectWidth: b,
			popupMinWidth: x
		}),
		mode: "multiple",
		value: ya(A, D, []),
		onChange: (e) => c(e ?? []),
		options: ee,
		loading: M.loading,
		notFoundContent: _a(M.loading),
		showSearch: i,
		filterOption: i ? !1 : void 0,
		onSearch: i ? C : void 0,
		onOpenChange: (e) => {
			T(e), e || C(void 0);
		},
		allowClear: !0,
		disabled: M.disabled,
		optionFilterProp: "label",
		style: { width: "100%" }
	});
	return y ? /* @__PURE__ */ J("div", {
		style: {
			display: "flex",
			gap: 8,
			width: "100%",
			alignItems: "flex-start"
		},
		children: [/* @__PURE__ */ q("div", {
			style: {
				flex: 1,
				minWidth: 0
			},
			children: N
		}), /* @__PURE__ */ q(Oa, {
			reference: e,
			referenceForm: m,
			referencePermissions: h,
			referenceTitle: g,
			referenceDefaultValues: _,
			referenceModalWidth: v,
			disabled: M.disabled,
			onCreated: (e) => {
				let t = e[r], n = Array.isArray(D) ? D : [];
				if (n.some((e) => e === t)) {
					j();
					return;
				}
				c([...n, t]), j();
			}
		})]
	}) : N;
}
function Ma({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, hideLabel: u, hidden: d, disabled: f, lazy: p = !0, recordSource: m, labelSource: h, fetchSelected: g = !0, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let T = ha(m), E = ha(h ? ma(h, t, e) : void 0);
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: u,
		hidden: d,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ q(ja, {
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
function Na(e) {
	return e instanceof File ? !0 : typeof e == "string" && e.length > 0;
}
function Pa(e) {
	if (e instanceof File) return e.name;
	if (typeof e == "string" && e.length > 0) try {
		return new URL(e, "http://local").pathname.split("/").filter(Boolean).pop() || e;
	} catch {
		return e.split("/").filter(Boolean).pop() || e;
	}
}
//#endregion
//#region src/crud/fields/useUploadPreviewUrl.ts
function Fa(e) {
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
function Ia({ value: e, onChange: t, disabled: n, clearable: r, accept: i = "image/*", previewWidth: a = 200 }) {
	let o = u(null), { labels: s } = Z(), c = Fa(e), l = r && Na(e);
	return /* @__PURE__ */ J(H, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			c ? /* @__PURE__ */ q(N, {
				src: c,
				alt: "",
				style: {
					maxWidth: a,
					maxHeight: a,
					objectFit: "contain"
				}
			}) : null,
			/* @__PURE__ */ J(H, {
				wrap: !0,
				children: [/* @__PURE__ */ q(w, {
					icon: /* @__PURE__ */ q(Ee, {}),
					disabled: n,
					onClick: () => o.current?.click(),
					children: s.chooseImage
				}), l ? /* @__PURE__ */ q(w, {
					icon: /* @__PURE__ */ q(he, {}),
					disabled: n,
					onClick: () => {
						t(null), o.current && (o.current.value = "");
					},
					children: s.clear
				}) : null]
			}),
			/* @__PURE__ */ q("input", {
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
function La({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c, previewWidth: l }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ q(Ia, {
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
function Ra({ value: e, onChange: t, disabled: n, clearable: r, accept: i }) {
	let a = u(null), { labels: o } = Z(), s = Pa(e), c = typeof e == "string" && e.length > 0 ? e : void 0, l = r && Na(e);
	return /* @__PURE__ */ J(H, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			s ? /* @__PURE__ */ J(H, { children: [/* @__PURE__ */ q(Se, {}), c ? /* @__PURE__ */ q(W.Link, {
				href: c,
				target: "_blank",
				rel: "noopener noreferrer",
				children: s
			}) : /* @__PURE__ */ q(W.Text, { children: s })] }) : null,
			/* @__PURE__ */ J(H, {
				wrap: !0,
				children: [/* @__PURE__ */ q(w, {
					icon: /* @__PURE__ */ q(Ee, {}),
					disabled: n,
					onClick: () => a.current?.click(),
					children: o.chooseFile
				}), l ? /* @__PURE__ */ q(w, {
					icon: /* @__PURE__ */ q(he, {}),
					disabled: n,
					onClick: () => {
						t(null), a.current && (a.current.value = "");
					},
					children: o.clear
				}) : null]
			}),
			/* @__PURE__ */ q("input", {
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
function za({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c }) {
	return /* @__PURE__ */ q($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ q(Ra, {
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
function Ba(e) {
	return e.includes(".") ? e.split(".") : e;
}
//#endregion
//#region src/crud/columns/TextColumn.tsx
function Va({ source: e, label: t, sortable: n = !0 }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Ba(e),
			key: e,
			sorter: n ? !0 : void 0
		})
	}), [
		e,
		t,
		n
	])), null;
}
function Ha(e, t, n) {
	return typeof n == "function" ? n(e) : n ? Pr(e, n) : Pr(e, t);
}
//#endregion
//#region src/crud/columns/NumberColumn.tsx
function Ua({ source: e, label: t, sortable: n = !0 }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Ba(e),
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
function Wa({ source: e, label: t, sortable: n = !0 }) {
	let { labels: r } = Z();
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Ba(e),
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
//#region src/crud/columns/DateColumn.tsx
function Ga({ source: e, label: t, sortable: n = !0 }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Ba(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => e ? String(e).slice(0, 10) : "—"
		})
	}), [
		e,
		t,
		n
	])), null;
}
//#endregion
//#region src/crud/columns/ReferenceColumn.tsx
function Ka({ record: e, source: t, display: n, reference: r, choices: i, optionLabel: a, optionValue: o }) {
	let { labelForValue: s } = Da(i, r, a, o), c = Pr(e, t);
	if (typeof n == "function") return /* @__PURE__ */ q(K, { children: n(e) });
	if (n && n !== t) {
		let r = Ha(e, t, n);
		return /* @__PURE__ */ q(K, { children: r == null ? "—" : String(r) });
	}
	return /* @__PURE__ */ q(K, { children: s(c) });
}
function qa({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", display: o, sortable: s = !0 }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: s,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: s ? !0 : void 0,
			render: (s, c) => /* @__PURE__ */ q(Ka, {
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
function Ja({ record: e, source: t, reference: n, choices: r, optionLabel: i, optionValue: a }) {
	let { labelsForValues: o } = Da(r, n, i, a), s = Pr(e, t);
	return /* @__PURE__ */ q(K, { children: o(Array.isArray(s) ? s : []) });
}
function Ya({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", sortable: o = !1 }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: o,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: o ? !0 : void 0,
			render: (t, o) => /* @__PURE__ */ q(Ja, {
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
function Xa({ source: e, label: t, sortable: n = !1, width: r = 40, height: i = 40, objectFit: a = "cover", borderRadius: o = 4, alt: s = "" }) {
	return er(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Ba(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => e == null || e === "" ? null : /* @__PURE__ */ q("img", {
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
function Za({ source: e, label: t, sortable: n = !1, render: r }) {
	return er(l(() => ({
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
function Qa({ source: e, label: t }) {
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ q(F, {
			placeholder: t ?? e,
			value: n,
			onChange: (e) => r(e ?? void 0),
			style: { minWidth: 120 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/BooleanFilter.tsx
function $a({ source: e, label: t }) {
	let { labels: n } = Z();
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: r, onChange: i }) => /* @__PURE__ */ q(V, {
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
function eo({ source: e, label: t }) {
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ q(O, {
			allowClear: !0,
			placeholder: t ?? e,
			value: n ? Fe(String(n)) : null,
			onChange: (e) => r(e ? e.format("YYYY-MM-DD") : void 0),
			style: { minWidth: 160 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/SelectFilter.tsx
function to({ source: e, label: t, choices: n, multiple: r }) {
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: i, onChange: a }) => /* @__PURE__ */ q(V, {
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
function no({ source: e, label: t, reference: n, choices: r, optionLabel: i, optionValue: a, multiple: o, search: s, lazy: c = !0, fetchSelected: l = !0, popupMatchSelectWidth: u, popupMinWidth: f, value: p, onChange: m }) {
	let [h, g] = d(), [_, v] = d(!1), { options: y, loading: b, selectedLoading: x } = Da(r, n, i, a, s ? h : void 0, {
		lazy: c,
		active: _ || !!h,
		selectedValues: p,
		fetchSelected: l
	}), S = va(b, x), C = p;
	return /* @__PURE__ */ q(V, {
		...ga({
			popupMatchSelectWidth: u,
			popupMinWidth: f
		}),
		allowClear: !0,
		mode: o ? "multiple" : void 0,
		placeholder: t ?? e,
		value: ya(x, C, o ? [] : void 0),
		onChange: m,
		options: y.map((e) => ({
			label: e.label,
			value: e.value
		})),
		loading: S.loading,
		disabled: S.disabled,
		notFoundContent: _a(S.loading),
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
function ro({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", multiple: o, search: s, lazy: c = !0, fetchSelected: u = !0, popupMatchSelectWidth: d, popupMinWidth: f }) {
	return lr(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: l, onChange: p }) => /* @__PURE__ */ q(no, {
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
function io(e) {
	return /* @__PURE__ */ q(ro, {
		...e,
		multiple: !0
	});
}
//#endregion
export { Qt as AdminApp, Bt as AdminLayout, Je as AdminLocaleProvider, Kn as AppHub, qn as AppLauncherButton, nt as AppThemeProvider, Hn as AuthAlternateLink, Un as AuthPageLayout, ft as AuthProvider, Wa as BooleanColumn, Hi as BooleanField, $a as BooleanFilter, Za as CustomColumn, nr as DEFAULT_TEXT_FILTER_DEBOUNCE_MS, en as DataProvider, Ga as DateColumn, Ji as DateField, eo as DateFilter, Yi as DateTimeField, it as DensitySwitch, sn as EXPECTED_VALIDATION_BODY_HINT, $ as FieldWrapper, za as FileField, vi as FilterBar, Fi as FormStep, Li as FormSteps, Mi as FormTab, Pi as FormTabs, Vt as Guard, Ut as GuestOnly, Ci as HiddenSources, Xa as ImageColumn, La as ImageField, Di as InlineFormSet, Oi as InlineFormSetStacked, Wn as LoginPage, Ua as NumberColumn, Vi as NumberField, Qa as NumberFilter, ta as PasswordField, _t as PermissionsProvider, Gn as PlaceholderPage, Ht as Protected, qa as ReferenceColumn, Aa as ReferenceField, ro as ReferenceFilter, Ya as ReferenceManyColumn, Ma as ReferenceManyField, io as ReferenceManyFilter, Wt as RequirePermission, yi as ResourceForm, Zr as ResourceFormModal, gi as ResourceList, $i as SelectField, to as SelectFilter, Bi as TextAreaField, Va as TextColumn, zi as TextField, ar as TextFilter, at as ThemeSwitch, ot as ThemeToolbar, Qi as TimeField, Fn as applyInMemoryListParams, Q as asStringMessages, Ir as buildFormPayload, Lr as buildInlineRowsPayload, Kr as buildResourceFormSubmitBody, Ba as columnDataIndex, an as combineResourceHandlers, Zt as createAdminRouter, In as createMemoryResourceHandlers, yt as createPermissionsChecker, Ln as createRestResourceHandlers, ht as createSessionStorageAuthAdapter, Ge as defaultAdminLabels, Yt as deriveAuthPaths, pn as describeNonStandardValidationBody, wt as filterFlatNavItems, At as filterNavByPermission, St as filterNavItems, Nn as filterRows, xn as finalizeFormErrors, Ct as flattenNavLeaves, bn as flattenNestedArrayErrors, Ke as formatLabel, gn as getErrorBody, Pr as getFormValue, xt as getNavItemLabel, Gt as getRouteAccess, An as getRowById, Rr as hasUploadValues, on as isAbortError, wi as nestedFieldPath, wn as parseDjangoDRFFormErrors, Tn as parseDotNetFormErrors, En as parseNodeFormErrors, Kt as partitionAdminRoutes, Gr as prepareFormSubmitBody, vn as resolveErrorBody, ma as resolveLabelSourcePath, Fr as setFormValue, zn as toDjangoRestOrdering, Wr as toFormData, Vn as toJsonApiSort, Bn as toODataOrderBy, qr as useAbortableEffect, Z as useAdminLabels, pt as useAuth, bt as useCan, Da as useChoices, tn as useDataProvider, Ye as useIsRtl, ii as useListQueryState, vt as usePermissions, yr as useRegisterPayloadField, br as useRegisterSectionField, fi as useResourceListContext, rt as useThemeMode };
