import { Children as e, createContext as t, createElement as n, forwardRef as r, isValidElement as i, useCallback as a, useContext as o, useEffect as s, useLayoutEffect as c, useMemo as l, useRef as u, useState as d } from "react";
import { Link as f, Navigate as p, Outlet as m, RouterProvider as h, createBrowserRouter as g, useLocation as _, useNavigate as v, useParams as y, useSearchParams as b } from "react-router-dom";
import { Alert as x, App as S, Avatar as C, Button as w, Card as T, Col as E, ConfigProvider as D, DatePicker as O, Drawer as k, Dropdown as A, Flex as j, Form as M, Grid as N, Image as P, Input as F, InputNumber as I, Layout as L, List as R, Menu as z, Modal as ee, Pagination as te, Popover as ne, Row as re, Segmented as ie, Select as B, Space as V, Spin as ae, Steps as H, Switch as oe, Table as se, Tabs as U, TimePicker as ce, Tooltip as W, Typography as G, theme as K } from "antd";
import { Fragment as q, jsx as J, jsxs as Y } from "react/jsx-runtime";
import { AppstoreOutlined as le, ArrowLeftOutlined as ue, CaretDownOutlined as de, CaretUpOutlined as fe, ColumnHeightOutlined as pe, DeleteOutlined as me, DesktopOutlined as he, EditOutlined as ge, LayoutOutlined as _e, LogoutOutlined as ve, MenuOutlined as ye, MoonOutlined as be, PaperClipOutlined as xe, PlusOutlined as Se, SearchOutlined as Ce, SettingOutlined as X, SunOutlined as we, UploadOutlined as Te, UserOutlined as Ee } from "@ant-design/icons";
import { Controller as De, FormProvider as Oe, useFieldArray as ke, useForm as Ae, useFormContext as je, useFormState as Me, useWatch as Ne } from "react-hook-form";
import Pe from "dayjs";
import './index.css';//#region \0rolldown/runtime.js
var Fe = Object.create, Ie = Object.defineProperty, Le = Object.getOwnPropertyDescriptor, Re = Object.getOwnPropertyNames, ze = Object.getPrototypeOf, Be = Object.prototype.hasOwnProperty, Ve = (e, t) => () => (t || (e((t = { exports: {} }).exports, t), e = null), t.exports), He = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (var i = Re(t), a = 0, o = i.length, s; a < o; a++) s = i[a], !Be.call(e, s) && s !== n && Ie(e, s, {
		get: ((e) => t[e]).bind(null, s),
		enumerable: !(r = Le(t, s)) || r.enumerable
	});
	return e;
}, Ue = (e, t, n) => (n = e == null ? {} : Fe(ze(e)), He(t || !e || !e.__esModule ? Ie(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), We = t(null);
function Ge(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "light" || t === "dark" || t === "system") return t;
	} catch {}
	return "system";
}
function Ke() {
	return window.matchMedia("(prefers-color-scheme: dark)").matches;
}
function qe(e) {
	try {
		let t = localStorage.getItem(e);
		if (t === "comfortable" || t === "compact") return t;
	} catch {}
	return "compact";
}
var Je = "ding-react-admin-theme-mode", Ye = "ding-react-admin-theme-density";
function Xe({ children: e, modeStorageKey: t = Je, densityStorageKey: n = Ye }) {
	let [r, i] = d(() => Ge(t)), [a, o] = d(() => qe(n)), [c, u] = d(Ke);
	s(() => {
		if (r !== "system") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)"), t = () => u(e.matches);
		return t(), e.addEventListener("change", t), () => e.removeEventListener("change", t);
	}, [r]);
	let f = (e) => {
		i(e);
		try {
			localStorage.setItem(t, e);
		} catch {}
	}, p = (e) => {
		o(e);
		try {
			localStorage.setItem(n, e);
		} catch {}
	}, m = r === "system" ? c ? "dark" : "light" : r, h = l(() => {
		let e = m === "dark" ? K.darkAlgorithm : K.defaultAlgorithm;
		return { algorithm: a === "compact" ? [e, K.compactAlgorithm] : e };
	}, [m, a]), g = l(() => ({
		mode: r,
		setMode: f,
		resolved: m,
		density: a,
		setDensity: p
	}), [
		r,
		m,
		a,
		f,
		p
	]);
	return /* @__PURE__ */ J(We.Provider, {
		value: g,
		children: /* @__PURE__ */ J(D, {
			theme: h,
			children: e
		})
	});
}
function Ze() {
	let e = o(We);
	if (!e) throw Error("useThemeMode must be used within AppThemeProvider");
	return e;
}
//#endregion
//#region src/components/DensitySwitch.tsx
var Qe = [{
	label: "Comfortable",
	value: "comfortable",
	icon: /* @__PURE__ */ J(_e, {})
}, {
	label: "Compact",
	value: "compact",
	icon: /* @__PURE__ */ J(pe, {})
}];
function $e() {
	let { density: e, setDensity: t } = Ze();
	return /* @__PURE__ */ J(ie, {
		size: "small",
		value: e,
		options: Qe,
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/components/ThemeSwitch.tsx
var et = [
	{
		label: "Light",
		value: "light",
		icon: /* @__PURE__ */ J(we, {})
	},
	{
		label: "Dark",
		value: "dark",
		icon: /* @__PURE__ */ J(be, {})
	},
	{
		label: "Auto",
		value: "system",
		icon: /* @__PURE__ */ J(he, {})
	}
];
function tt() {
	let { mode: e, setMode: t } = Ze();
	return /* @__PURE__ */ J(ie, {
		size: "small",
		value: e,
		options: et,
		onChange: (e) => t(e)
	});
}
//#endregion
//#region src/components/ThemeToolbar.tsx
function nt() {
	let { token: e } = K.useToken();
	return /* @__PURE__ */ J(ne, {
		placement: N.useBreakpoint().lg ? "bottomRight" : "bottom",
		trigger: "click",
		content: /* @__PURE__ */ Y(V, {
			orientation: "vertical",
			size: "middle",
			style: {
				minWidth: 240,
				maxWidth: "min(92vw, 320px)"
			},
			children: [/* @__PURE__ */ J(tt, {}), /* @__PURE__ */ J($e, {})]
		}),
		styles: { content: { padding: e.paddingSM } },
		children: /* @__PURE__ */ J(w, {
			type: "default",
			icon: /* @__PURE__ */ J(X, {}),
			"aria-label": "Display and theme settings"
		})
	});
}
//#endregion
//#region src/components/NavMenuSearch.tsx
function rt({ value: e, onChange: t, placeholder: n = "Search menu…", variant: r = "on-dark" }) {
	let { token: i } = K.useToken(), a = r === "on-dark";
	return /* @__PURE__ */ J("div", {
		style: {
			flexShrink: 0,
			paddingInline: i.paddingSM,
			paddingBlock: i.paddingXS
		},
		children: /* @__PURE__ */ J(D, {
			theme: a ? { token: { colorTextPlaceholder: "rgba(255, 255, 255, 0.45)" } } : void 0,
			children: /* @__PURE__ */ J(F, {
				allowClear: !0,
				size: "small",
				value: e,
				onChange: (e) => {
					t(e.target.value);
				},
				placeholder: n,
				prefix: /* @__PURE__ */ J(Ce, { style: { color: a ? "rgba(255, 255, 255, 0.45)" : i.colorTextDescription } }),
				"aria-label": n,
				styles: {
					input: a ? { color: "rgba(255, 255, 255, 0.88)" } : void 0,
					clear: a ? { color: "rgba(255, 255, 255, 0.45)" } : void 0
				},
				style: {
					background: a ? "rgba(255, 255, 255, 0.08)" : i.colorFillTertiary,
					borderColor: "transparent",
					boxShadow: "none"
				}
			})
		})
	});
}
//#endregion
//#region src/components/ScrollableArea.tsx
var it = r(function({ children: e, className: t, style: n, variant: r = "default" }, i) {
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
}), at = t(null), ot = "User";
function st(e) {
	return e.getUserLabel?.() ?? ot;
}
function ct({ children: e, adapter: t }) {
	let [n, r] = d(() => t.getToken()), [i, o] = d(() => st(t)), s = a(async (e) => {
		await t.login(e), r(t.getToken()), o(st(t));
	}, [t]), c = a(() => {
		t.logout(), r(t.getToken()), o(st(t));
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
	return /* @__PURE__ */ J(at.Provider, {
		value: u,
		children: e
	});
}
function lt() {
	let e = o(at);
	if (!e) throw Error("useAuth must be used within AuthProvider");
	return e;
}
var ut = "ding-react-admin-auth";
function dt(e = ut) {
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
var ft = t(null);
function pt({ children: e, can: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ J(ft.Provider, {
		value: n,
		children: e
	});
}
function mt() {
	let e = o(ft);
	if (!e) throw Error("usePermissions must be used within PermissionsProvider");
	return e;
}
function ht(e) {
	return (t) => e()?.includes(t) ?? !1;
}
function gt(e) {
	let t = mt();
	return a(() => t(e), [t, e]);
}
//#endregion
//#region src/layouts/navFilter.ts
function _t(e) {
	let { label: t } = e;
	return typeof t == "string" ? t : typeof t == "number" ? String(t) : "";
}
function vt(e, t) {
	let n = t.trim().toLowerCase();
	if (!n) return e;
	function r(e) {
		let t = [];
		for (let i of e) {
			let e = _t(i).toLowerCase().includes(n);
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
function yt(e, t) {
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
function bt(e, t) {
	let n = t.trim().toLowerCase();
	return n ? e.filter((e) => {
		let t = _t(e).toLowerCase(), r = (e.group ?? "").toLowerCase();
		return t.includes(n) || r.includes(n);
	}) : [];
}
function xt(e) {
	return `${e}__submenu`;
}
function St(e) {
	let t = [];
	function n(e) {
		for (let r of e) r.children?.length && (t.push(xt(r.path)), n(r.children));
	}
	return n(e), t;
}
//#endregion
//#region src/components/NavMenuLabel.tsx
function Ct({ label: e, title: t }) {
	return t ? /* @__PURE__ */ J(W, {
		title: t,
		placement: "right",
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
function wt(e, t) {
	let n = t?.showLabelTooltip !== !1, r = t?.wrapLabels === !0, i = t?.collapsed === !0;
	return e.map((e) => {
		let a = e.Icon, o = a ? /* @__PURE__ */ J(a, {}) : void 0, s = _t(e), c = s && n ? /* @__PURE__ */ J(Ct, {
			label: e.label,
			title: s
		}) : r ? /* @__PURE__ */ J(Ct, {
			label: e.label,
			title: ""
		}) : e.label, l = i && s ? { title: s } : {};
		return e.children?.length ? {
			key: xt(e.path),
			icon: o,
			label: c,
			...l,
			children: wt(e.children, t)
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
function Tt(e, t, n) {
	if (!t) return !0;
	let r = t[n];
	return n === "read" && !r && (r = t.list), r ? e(r) : !1;
}
function Et(e, t) {
	return e.map((e) => {
		if (e.children?.length) {
			let n = Et(e.children, t);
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
var Dt = "#001529", Ot = "ding-react-admin-sider-collapsed";
function kt(e) {
	try {
		return localStorage.getItem(e) === "1";
	} catch {
		return !1;
	}
}
function At() {
	return N.useBreakpoint().lg !== !0;
}
function jt(e) {
	let t = /* @__PURE__ */ new Set();
	function n(e) {
		for (let r of e) r.children?.length ? n(r.children) : t.add(r.path);
	}
	return n(e), t;
}
function Mt(e, t) {
	function n(e) {
		for (let r of e) if (r.children?.length) {
			let e = n(r.children);
			if (e !== null) return [xt(r.path), ...e];
		} else if (r.path === t) return [];
		return null;
	}
	return n(e) ?? [];
}
function Nt({ wrapLabels: e, itemDivider: t = "none" }) {
	let n = ["ding-admin-nav-menu"];
	return e && n.push("ding-admin-nav-menu--wrap-labels"), t === "full" ? n.push("ding-admin-nav-menu--item-divider-full") : t === "inset" && n.push("ding-admin-nav-menu--item-divider-inset"), n.join(" ");
}
function Pt({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, navQuery: o, onNavQueryChange: s, showNavSearch: c, navSearchPlaceholder: l, scrollVariant: u, searchVariant: d, wrapLabels: f, itemDivider: p }) {
	return /* @__PURE__ */ Y(q, { children: [c && !n ? /* @__PURE__ */ J(rt, {
		value: o,
		onChange: s,
		placeholder: l,
		variant: d
	}) : null, /* @__PURE__ */ J(it, {
		variant: u,
		style: {
			flex: 1,
			minHeight: 0,
			overflowY: "auto",
			overflowX: "hidden"
		},
		children: /* @__PURE__ */ J(Ft, {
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
function Ft({ menuItems: e, selectedKeys: t, inlineCollapsed: n, openKeys: r, onOpenChange: i, onNavigate: a, wrapLabels: o, itemDivider: s }) {
	return /* @__PURE__ */ J(z, {
		className: Nt({
			wrapLabels: o,
			itemDivider: s
		}),
		mode: "inline",
		theme: "dark",
		inlineCollapsed: n,
		selectedKeys: t,
		tooltip: {
			placement: "right",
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
function It({ navItems: e, brand: t = "Admin", collapsedBrand: n = "A", mobileDrawerTitle: r, headerExtras: i, userMenuItems: o, onUserMenuClick: c, loginPath: f = "/login", siderCollapsedStorageKey: p = Ot, navSearch: h = !0, navMenu: g, hideSider: y = !1 }) {
	let b = v(), x = _(), { resolved: S } = Ze(), T = S === "dark", { logout: E, userLabel: D } = lt(), O = mt(), [j, M] = d(() => kt(p)), [N, P] = d(!1), F = At(), { token: I } = K.useToken(), R = u(null), [z, ee] = d(""), te = h !== !1, ne = typeof h == "object" ? h.placeholder : void 0, re = g?.wrapLabels !== !1, ie = g?.itemDivider ?? "inset", B = r ?? t, V = () => {
		E(), b(f, { replace: !0 });
	}, ae = a((e) => {
		M(e);
		try {
			localStorage.setItem(p, e ? "1" : "0");
		} catch {}
	}, [p]);
	s(() => {
		F || P(!1);
	}, [F]), s(() => {
		P(!1);
	}, [x.pathname]), s(() => {
		R.current?.scrollTo({
			top: 0,
			left: 0
		});
	}, [x.pathname]), s(() => {
		j && ee("");
	}, [j]);
	let H = l(() => Et(e, O), [e, O]), oe = z.trim(), se = oe.length > 0, U = l(() => se ? vt(H, oe) : H, [
		H,
		oe,
		se
	]), ce = l(() => jt(U), [U]), W = l(() => wt(U, {
		showLabelTooltip: !j && !re,
		wrapLabels: re && !j,
		collapsed: j
	}), [
		U,
		j,
		re
	]), q = l(() => St(U), [U]), le = l(() => Mt(H, x.pathname), [H, x.pathname]), [ue, de] = d(() => Mt(H, x.pathname));
	s(() => {
		de((e) => [...new Set([...e, ...le])]);
	}, [le]);
	let fe = a((e) => {
		de(e);
	}, []), pe = se ? q : ue, me = a((e) => {
		ee(e);
	}, []), he = l(() => [{
		key: "logout",
		icon: /* @__PURE__ */ J(ve, {}),
		label: "Log out",
		danger: !0
	}], []), ge = o ?? he, _e = (e) => {
		if (c) {
			c(e);
			return;
		}
		e.key === "logout" && V();
	}, be = T ? I.colorBgContainer : Dt, xe = T ? "default" : "on-dark", Se = T ? "app" : "on-dark", Ce = [x.pathname], X = (e) => {
		ce.has(e) && (b(e), F && P(!1));
	};
	return /* @__PURE__ */ Y(L, {
		style: {
			height: "100vh",
			width: "100%",
			overflow: "hidden",
			background: I.colorBgLayout
		},
		children: [
			!y && !F && /* @__PURE__ */ J(L.Sider, {
				collapsible: !0,
				collapsed: j,
				onCollapse: ae,
				collapsedWidth: 64,
				style: {
					background: be,
					height: "100vh",
					overflow: "hidden",
					borderInlineEnd: T ? `1px solid ${I.colorSplit}` : void 0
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
							style: { color: I.colorTextLightSolid },
							children: j ? n : t
						})
					}), /* @__PURE__ */ J(Pt, {
						menuItems: W,
						selectedKeys: Ce,
						inlineCollapsed: j,
						openKeys: pe,
						onOpenChange: fe,
						onNavigate: X,
						navQuery: z,
						onNavQueryChange: me,
						showNavSearch: te,
						navSearchPlaceholder: ne,
						scrollVariant: xe,
						searchVariant: Se,
						wrapLabels: re,
						itemDivider: ie
					})]
				})
			}),
			!y && F && /* @__PURE__ */ J(k, {
				title: /* @__PURE__ */ J(G.Text, {
					strong: !0,
					style: { color: I.colorTextLightSolid },
					children: B
				}),
				placement: "left",
				size: 280,
				onClose: () => P(!1),
				open: N,
				styles: {
					header: {
						background: be,
						borderBottom: `1px solid ${I.colorSplit}`
					},
					body: {
						padding: 0,
						background: be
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
					children: /* @__PURE__ */ J(Pt, {
						menuItems: W,
						selectedKeys: Ce,
						inlineCollapsed: !1,
						openKeys: pe,
						onOpenChange: fe,
						onNavigate: X,
						navQuery: z,
						onNavQueryChange: me,
						showNavSearch: te,
						navSearchPlaceholder: ne,
						scrollVariant: xe,
						searchVariant: Se,
						wrapLabels: re,
						itemDivider: ie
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
						background: I.colorBgContainer,
						paddingInline: I.paddingLG,
						display: "flex",
						alignItems: "center",
						gap: I.marginSM,
						lineHeight: "normal",
						flexShrink: 0
					},
					children: [
						!y && F && /* @__PURE__ */ J(w, {
							type: "text",
							icon: /* @__PURE__ */ J(ye, {}),
							onClick: () => P(!0),
							"aria-label": "Open navigation"
						}),
						/* @__PURE__ */ J("div", { style: {
							flex: 1,
							minWidth: 0
						} }),
						i,
						/* @__PURE__ */ J(nt, {}),
						/* @__PURE__ */ J(A, {
							menu: {
								items: ge,
								onClick: _e
							},
							trigger: ["click"],
							children: /* @__PURE__ */ Y(w, {
								type: "text",
								style: {
									display: "inline-flex",
									alignItems: "center",
									gap: I.marginXS,
									maxWidth: F ? 44 : void 0,
									paddingInline: F ? I.paddingXS : void 0
								},
								"aria-label": "Account menu",
								children: [/* @__PURE__ */ J(C, {
									size: "small",
									icon: /* @__PURE__ */ J(Ee, {})
								}), !F && /* @__PURE__ */ J(G.Text, {
									type: "secondary",
									ellipsis: !0,
									style: { maxWidth: 160 },
									children: D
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
					children: /* @__PURE__ */ J(it, {
						ref: R,
						style: {
							margin: F ? I.marginSM : I.marginLG,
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
function Lt({ when: e, redirect: t, children: n }) {
	return e ? n : /* @__PURE__ */ J(p, {
		to: t,
		replace: !0
	});
}
function Rt({ children: e, redirectTo: t = "/login" }) {
	let { isAuthenticated: n } = lt();
	return /* @__PURE__ */ J(Lt, {
		when: n,
		redirect: t,
		children: e
	});
}
function zt({ children: e, redirectTo: t = "/" }) {
	let { isAuthenticated: n } = lt();
	return /* @__PURE__ */ J(Lt, {
		when: !n,
		redirect: t,
		children: e
	});
}
function Bt({ permission: e, redirect: t, children: n }) {
	return /* @__PURE__ */ J(Lt, {
		when: mt()(e),
		redirect: t,
		children: n
	});
}
//#endregion
//#region src/router/routeAccess.ts
function Vt(e) {
	return e.access ?? "protected";
}
function Ht(e) {
	let t = [], n = [], r = [];
	for (let i of e) {
		let e = Vt(i);
		e === "guest" ? t.push(i) : e === "public" ? n.push(i) : r.push(i);
	}
	return {
		guest: t,
		public: n,
		protected: r
	};
}
function Ut(e) {
	return e.replace(/^\/+/, "");
}
function Wt(e) {
	return `/${Ut(e)}`;
}
function Gt(e, t) {
	let { guest: n, protected: r } = Ht(e), i = n.find((e) => "path" in e && e.path), a = r.find((e) => "index" in e && e.index), o = r.find((e) => "path" in e && e.path), s = t?.unauthenticated;
	!s && i && "path" in i && i.path && (s = Wt(i.path));
	let c = t?.afterLogin;
	if (c || (a ? c = "/" : o && "path" in o && o.path && (c = Wt(o.path))), r.length > 0 && !s) throw Error("createAdminRouter: protected routes require redirects.unauthenticated or a guest route (access: \"guest\").");
	if (n.length > 0 && !c) throw Error("createAdminRouter: guest routes require redirects.afterLogin or a protected route (index or path).");
	return {
		loginPath: s ?? "/",
		homePath: c ?? "/"
	};
}
function Kt(e) {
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
function qt({ navItems: e, children: t, layoutProps: n, redirects: r }) {
	let { loginPath: i, homePath: a } = Gt(t, r), { guest: o, public: s, protected: c } = Ht(t), l = [];
	for (let e of o) !("path" in e) || !e.path || l.push({
		path: Ut(e.path),
		element: /* @__PURE__ */ J(zt, {
			redirectTo: a,
			children: e.element
		})
	});
	for (let e of s) !("path" in e) || !e.path || l.push({
		path: Ut(e.path),
		element: e.element
	});
	return c.length > 0 && l.push({
		path: "/",
		element: /* @__PURE__ */ J(Rt, {
			redirectTo: i,
			children: /* @__PURE__ */ J(It, {
				navItems: e,
				loginPath: i,
				...n
			})
		}),
		children: c.map(Kt)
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
function Jt({ navItems: e, routes: t, authRedirects: n, layoutProps: r, theme: i }) {
	let a = l(() => qt({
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
	return /* @__PURE__ */ J(Xe, {
		...i,
		children: /* @__PURE__ */ J(h, { router: a })
	});
}
//#endregion
//#region src/context/DataProvider.tsx
var Yt = t(null);
function Xt({ children: e, value: t }) {
	let n = l(() => t, [t]);
	return /* @__PURE__ */ J(Yt.Provider, {
		value: n,
		children: e
	});
}
function Zt() {
	let e = o(Yt);
	if (!e) throw Error("useDataProvider must be used within DataProvider");
	return e;
}
//#endregion
//#region src/data/resourceHandlers.ts
function Qt(e) {
	return "handlers" in e ? e : { handlers: e };
}
function $t(e, t, n) {
	if (!(!e || !t) && !Tt(e, t, n)) throw Error("Forbidden");
}
function en(e, t) {
	let { can: n, guard: r, parseFormError: i } = t ?? {}, a = (t) => {
		let n = e[t];
		if (!n) throw Error(`Unknown resource: ${t}`);
		return Qt(n);
	};
	return {
		async getList(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "list"), $t(n, o, "list"), i.getList(t);
		},
		async getOne(e, t, i) {
			let { handlers: o, permissions: s } = a(e);
			return r?.(e, "read"), $t(n, s, "read"), o.getOne(t, i);
		},
		async create(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "add"), $t(n, o, "add"), i.create(t);
		},
		async update(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "change"), $t(n, o, "change"), i.update(t);
		},
		async delete(e, t) {
			let { handlers: i, permissions: o } = a(e);
			return r?.(e, "delete"), $t(n, o, "delete"), i.delete(t);
		},
		parseFormError: i
	};
}
//#endregion
//#region src/data/abortError.ts
function tn(e) {
	if (typeof e != "object" || !e) return !1;
	let t = e;
	return t.name === "AbortError" || t.name === "CanceledError" || t.code === "ERR_CANCELED";
}
//#endregion
//#region src/data/parseFormErrorHelpers.ts
var nn = "Expected HTTP 400 with a JSON object such as `{ \"field_name\": [\"message\"] }` or `{ \"non_field_errors\": [\"message\"] }`.", rn = 300;
function Z(e) {
	if (typeof e == "string") return [e];
	if (Array.isArray(e)) {
		let t = e.filter((e) => typeof e == "string");
		if (t.length) return t;
	}
	return [];
}
function an(e) {
	return e.length === 1 ? e[0] : e;
}
function on(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function sn(e) {
	return typeof Response < "u" && e instanceof Response ? !0 : typeof e == "object" && !!e && typeof e.json == "function" && typeof e.status == "number" && e.headers != null;
}
function cn(e, t) {
	if (t) return t;
	if (e === null) return "(no JSON body)";
	try {
		let t = JSON.stringify(e);
		return t.length > rn ? `${t.slice(0, rn)}…` : t;
	} catch {
		return String(e);
	}
}
function ln(e, t) {
	return `Non-standard validation response. ${nn} Received: ${cn(e, t?.hint)}`;
}
function un(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	if (!t || typeof t != "object") return null;
	let n = t.status;
	return typeof n == "number" && (n === 400 || n === 422) ? n : null;
}
function dn(e) {
	if (!e || typeof e != "object") return null;
	let t = e.response;
	return sn(t) ? t.headers.get("content-type") : null;
}
function fn(e) {
	if (!e || typeof e != "object") return null;
	let t = e;
	if (on(t.body)) return t.body;
	if (on(t.data)) return t.data;
	let n = t.response;
	if (n && typeof n == "object" && !Array.isArray(n)) {
		let e = n.data;
		if (on(e)) return e;
	}
	return null;
}
function pn(e) {
	if (on(e)) return e;
	if (Array.isArray(e)) {
		let t = Z(e);
		return t.length ? { non_field_errors: an(t) } : null;
	}
	return null;
}
async function mn(e) {
	let t = fn(e);
	if (t) return t;
	if (!e || typeof e != "object") return null;
	let n = e.response;
	if (!sn(n)) return null;
	let r = n.headers.get("content-type");
	if (!r || !/application\/json/i.test(r)) return null;
	try {
		return pn(await n.clone().json());
	} catch {
		return null;
	}
}
function hn(e) {
	return Array.isArray(e) ? e.some((e) => e && typeof e == "object" && !Array.isArray(e) && Object.values(e).some((e) => Z(e).length > 0)) : !1;
}
function gn(e, t, n) {
	t.forEach((t, r) => {
		if (!(!t || typeof t != "object" || Array.isArray(t))) for (let [i, a] of Object.entries(t)) {
			let t = Z(a);
			t.length && (n[`${e}.${r}.${i}`] = an(t));
		}
	});
}
function _n(e, t) {
	return {
		fields: Object.keys(e).length ? e : void 0,
		global: t.length ? t : void 0
	};
}
var vn = new Set(["non_field_errors", "detail"]);
function yn(e) {
	let t = {}, n = [];
	for (let [r, i] of Object.entries(e)) {
		if (vn.has(r)) {
			n.push(...Z(i));
			continue;
		}
		if (hn(i)) {
			gn(r, i, t);
			continue;
		}
		let e = Z(i);
		e.length && (t[r] = an(e));
	}
	return !Object.keys(t).length && !n.length ? null : _n(t, n);
}
function bn(e, t) {
	let n = fn(e);
	return n ? yn(n) : null;
}
function xn(e, t, n) {
	let r = fn(e);
	if (!r) return null;
	let i = n?.camelCase ?? !0, a = n?.fieldMap, o = {}, s = [];
	n?.includeSummary && (s.push(...Z(r.title)), s.push(...Z(r.message)));
	let c = r.errors;
	if (c && typeof c == "object" && !Array.isArray(c)) for (let [e, t] of Object.entries(c)) {
		let n = a?.[e] ?? (i ? wn(e) : e), r = Z(t);
		r.length && (o[n] = an(r));
	}
	return !Object.keys(o).length && !s.length ? null : _n(o, s);
}
function Sn(e, t, n) {
	let r = fn(e);
	if (!r) return null;
	let i = {}, a = [], o = n?.fieldMap, s = r.errors;
	if (Array.isArray(s)) for (let e of s) {
		if (!e || typeof e != "object") continue;
		let t = e, n = typeof t.path == "string" && t.path || typeof t.param == "string" && t.param || typeof t.field == "string" && t.field, r = Z(t.msg)[0] ?? Z(t.message)[0];
		r && (n ? Cn(i, o?.[n] ?? n, r) : a.push(r));
	}
	else if (s && typeof s == "object") for (let [e, t] of Object.entries(s)) {
		let n = o?.[e] ?? e, r = Z(t);
		r.length && (i[n] = an(r));
	}
	let c = r.details;
	if (Array.isArray(c)) for (let e of c) {
		if (!e || typeof e != "object") continue;
		let t = e, n = (Array.isArray(t.path) ? t.path : []).map((e) => String(e)).join("."), r = Z(t.message)[0];
		if (r) if (n) {
			let e = o?.[n] ?? n;
			i[e] = r;
		} else a.push(r);
	}
	return a.push(...Z(r.error)), !Object.keys(i).length && !a.length ? null : _n(i, a);
}
function Cn(e, t, n) {
	let r = e[t];
	if (!r) {
		e[t] = n;
		return;
	}
	e[t] = Array.isArray(r) ? [...r, n] : [r, n];
}
function wn(e) {
	return e && e.charAt(0).toLowerCase() + e.slice(1);
}
//#endregion
//#region src/data/inMemoryList.ts
function Tn(e, t) {
	return e === t || String(e) === String(t);
}
function En(e, t) {
	let n = e.find((e) => Tn(e.id, t));
	if (!n) throw Error("Not found");
	return n;
}
function Dn(e, t) {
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
function On(e, t) {
	return t == null || t === "" ? !0 : Array.isArray(t) ? t.length === 0 ? !0 : Array.isArray(e) ? t.some((t) => e.includes(t)) : t.includes(e) : Array.isArray(e) ? e.includes(t) : typeof t == "string" && typeof e == "string" ? e.toLowerCase().includes(t.toLowerCase()) : e === t;
}
function kn(e, t) {
	return t ? e.filter((e) => Object.entries(t).every(([t, n]) => On(e[t], n))) : e;
}
function An(e, t, n) {
	let r = (t - 1) * n;
	return {
		data: e.slice(r, r + n),
		total: e.length
	};
}
function jn(e, t) {
	let { pagination: n, sort: r, filter: i } = t, a = kn(e, i);
	if (r) {
		let e = Array.isArray(r) ? r : [r];
		e.length > 0 && e[0]?.field && (a = Dn(a, e));
	}
	return n ? An(a, n.page, n.perPage) : {
		data: a,
		total: a.length
	};
}
//#endregion
//#region src/data/createMemoryResourceHandlers.ts
function Mn(e) {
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
			return jn(t(e.scopeList ? e.scopeList(e.getRows(), n) : e.getRows()), n);
		},
		async getOne(t, n) {
			return { data: En(e.getRows(), t) };
		},
		async create(t) {
			let r = n(t, e.nextId());
			return e.getRows().push(r), { data: r };
		},
		async update({ id: t, data: n }) {
			let i = En(e.getRows(), t), a = r(i, n);
			return Object.assign(i, a), { data: i };
		},
		async delete(t) {
			let n = e.getRows(), r = n.findIndex((e) => Tn(e.id, t));
			if (r < 0) return { data: null };
			let [i] = n.splice(r, 1);
			return e.afterDelete?.(i), { data: i };
		}
	};
}
//#endregion
//#region src/data/createRestResourceHandlers.ts
function Nn(e) {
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
function Pn(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function Fn(e) {
	let t = Pn(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function In(e) {
	let t = Pn(e);
	if (t.length !== 0) return t.map((e) => `${e.field} ${e.order === "DESC" ? "desc" : "asc"}`).join(",");
}
function Ln(e) {
	let t = Pn(e);
	if (t.length !== 0) return t.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
//#endregion
//#region src/components/AuthAlternateLink.tsx
function Rn({ prompt: e, linkText: t, to: n }) {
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
function zn({ children: e, brand: t, footer: n, showThemeToolbar: r = !0 }) {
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
				children: /* @__PURE__ */ J(nt, {})
			}) : null,
			t ? /* @__PURE__ */ J("div", {
				style: {
					flexShrink: 0,
					textAlign: "center",
					padding: "0 24px 16px"
				},
				children: t
			}) : null,
			/* @__PURE__ */ J(it, {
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
function Bn({ title: e = "Sign in", description: t = "Use any username and password to continue.", logo: n, brand: r, extraFields: i, showThemeToolbar: a = !0, afterLoginPath: o = "/", alternateAuth: s, footer: c }) {
	let { login: l } = lt(), u = v();
	return /* @__PURE__ */ J(zn, {
		brand: r ?? n,
		footer: c ?? (s ? /* @__PURE__ */ J(Rn, {
			prompt: s.prompt ?? "Don't have an account?",
			linkText: s.linkText,
			to: s.to
		}) : null),
		showThemeToolbar: a,
		children: /* @__PURE__ */ Y(T, {
			style: {
				width: "100%",
				maxWidth: 360
			},
			title: e,
			children: [t ? /* @__PURE__ */ J(G.Paragraph, {
				type: "secondary",
				style: { marginTop: 0 },
				children: t
			}) : null, /* @__PURE__ */ Y(M, {
				layout: "vertical",
				onFinish: async (e) => {
					await l({
						username: String(e.username ?? ""),
						password: String(e.password ?? ""),
						...e
					}), u(o, { replace: !0 });
				},
				children: [
					/* @__PURE__ */ J(M.Item, {
						name: "username",
						label: "Username",
						rules: [{
							required: !0,
							message: "Required"
						}],
						children: /* @__PURE__ */ J(F, { autoComplete: "username" })
					}),
					/* @__PURE__ */ J(M.Item, {
						name: "password",
						label: "Password",
						rules: [{
							required: !0,
							message: "Required"
						}],
						children: /* @__PURE__ */ J(F.Password, { autoComplete: "current-password" })
					}),
					i,
					/* @__PURE__ */ J(M.Item, {
						style: { marginBottom: 0 },
						children: /* @__PURE__ */ J(w, {
							type: "primary",
							htmlType: "submit",
							block: !0,
							children: "Log in"
						})
					})
				]
			})]
		})
	});
}
//#endregion
//#region src/pages/PlaceholderPage.tsx
function Vn({ title: e }) {
	return /* @__PURE__ */ J(G.Title, {
		level: 3,
		style: { marginTop: 0 },
		children: e
	});
}
//#endregion
//#region src/components/AppHub.tsx
function Hn({ apps: e, menuItems: t, onAppClick: n, onMenuClick: r, menuSearchPlaceholder: i = "Search menus across apps…", className: a, maxWidth: o = 960, loading: s = !1 }) {
	let c = v(), { token: u } = K.useToken(), [f, p] = d(""), m = (e) => {
		if (n) {
			n(e);
			return;
		}
		c(e.path);
	}, h = (e) => {
		if (r) {
			r(e);
			return;
		}
		c(e.path);
	}, g = f.trim(), _ = l(() => t && g ? bt(t, g) : [], [t, g]), y = !!(t && g);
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
			children: /* @__PURE__ */ J(rt, {
				value: f,
				onChange: p,
				placeholder: i,
				variant: "app"
			})
		}) : null, s ? /* @__PURE__ */ J("div", {
			style: {
				display: "flex",
				justifyContent: "center",
				padding: u.paddingXL
			},
			children: /* @__PURE__ */ J(ae, { size: "large" })
		}) : y ? /* @__PURE__ */ J(R, {
			bordered: !0,
			dataSource: _,
			locale: { emptyText: "No menus match your search." },
			style: {
				background: u.colorBgContainer,
				borderRadius: u.borderRadiusLG
			},
			renderItem: (e) => {
				let t = e.Icon;
				return /* @__PURE__ */ J(R.Item, {
					style: { cursor: "pointer" },
					onClick: () => h(e),
					children: /* @__PURE__ */ J(R.Item.Meta, {
						avatar: t ? /* @__PURE__ */ J("span", {
							style: {
								fontSize: 20,
								lineHeight: 1
							},
							children: /* @__PURE__ */ J(t, {})
						}) : void 0,
						title: _t(e),
						description: e.group
					})
				});
			}
		}) : /* @__PURE__ */ J(re, {
			gutter: [16, 16],
			justify: "center",
			children: e.map((e) => {
				let t = e.Icon;
				return /* @__PURE__ */ J(E, {
					xs: 12,
					sm: 8,
					md: 6,
					lg: 4,
					style: { maxWidth: 200 },
					children: /* @__PURE__ */ J(T, {
						hoverable: !0,
						onClick: () => m(e),
						styles: { body: {
							textAlign: "center",
							padding: u.paddingLG
						} },
						children: /* @__PURE__ */ Y(V, {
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
function Un({ hubPath: e = "/", label: t = "Apps", onClick: n }) {
	let r = v();
	return /* @__PURE__ */ J(w, {
		type: "text",
		icon: /* @__PURE__ */ J(le, {}),
		onClick: () => {
			if (n) {
				n();
				return;
			}
			r(e);
		},
		children: t
	});
}
//#endregion
//#region src/crud/utils/sortQueryParam.ts
function Wn(e) {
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
function Gn(e) {
	return e.length === 0 ? null : e.map((e) => e.order === "DESC" ? `-${e.field}` : e.field).join(",");
}
function Kn(e) {
	return new Map(e.map((e, t) => [e.field, t + 1]));
}
//#endregion
//#region src/crud/context/ListContext.tsx
var qn = t(null);
function Jn({ children: e, toggleSort: t, sort: n }) {
	let [r, i] = d([]), o = l(() => new Set(n.map((e) => e.field)), [n]), s = l(() => new Map(n.map((e) => [e.field, e.order])), [n]), c = l(() => Kn(n), [n]), u = a((e) => (i((t) => {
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
	return /* @__PURE__ */ J(qn.Provider, {
		value: f,
		children: e
	});
}
function Yn() {
	let e = o(qn);
	if (!e) throw Error("Column components must be used within ResourceList");
	return e;
}
function Xn(e) {
	let { registerColumn: t } = Yn();
	s(() => t(e), [t, e]);
}
//#endregion
//#region src/crud/utils/useDebouncedValue.ts
function Zn(e, t) {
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
var Qn = 300;
function $n(e) {
	if (!(e == null || e === "")) return String(e);
}
function er({ value: e, onChange: t, placeholder: n, debounceMs: r }) {
	let [i, a] = d(() => e ?? ""), o = Zn(i, r);
	return s(() => {
		a(e ?? "");
	}, [e]), s(() => {
		if (r <= 0 || o !== i) return;
		let n = $n(o);
		n !== $n(e) && t(n);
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
			a(n), (r <= 0 || n === "") && t($n(n));
		},
		style: { minWidth: 160 }
	});
}
function tr({ source: e, label: t, placeholder: n, debounceMs: r }) {
	let i = ir(), a = r ?? i?.textFilterDebounceMs ?? 300;
	return ar(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: r, onChange: i }) => /* @__PURE__ */ J(er, {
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
var nr = t(null);
function rr({ children: e, values: t, setFilterValue: n, clearFilters: r, textFilterDebounceMs: i = 300 }) {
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
	return /* @__PURE__ */ J(nr.Provider, {
		value: u,
		children: e
	});
}
function ir() {
	return o(nr);
}
function ar(e) {
	let t = ir()?.registerFilter;
	s(() => {
		if (t) return t(e);
	}, [t, e]);
}
//#endregion
//#region src/crud/context/FormContext.tsx
var or = t(null);
function sr({ children: e, resource: t, isNew: n, disabled: r }) {
	return /* @__PURE__ */ J(or.Provider, {
		value: {
			resource: t,
			isNew: n,
			disabled: r
		},
		children: e
	});
}
function cr() {
	return o(or);
}
//#endregion
//#region src/crud/context/FormSectionContext.tsx
var lr = t(null);
function ur({ sourcesRef: e, children: t }) {
	return /* @__PURE__ */ J(lr.Provider, {
		value: e,
		children: t
	});
}
function dr() {
	return o(lr);
}
//#endregion
//#region src/crud/context/PayloadFieldsContext.tsx
var fr = t(null);
function pr({ children: e, fieldsRef: t }) {
	return /* @__PURE__ */ J(fr.Provider, {
		value: t,
		children: e
	});
}
function mr() {
	return o(fr);
}
function hr(e, t = !0) {
	let n = mr();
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
function gr(e, t = !0) {
	let n = dr();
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
var _r = t(null);
function vr({ children: e, registryRef: t }) {
	return /* @__PURE__ */ J(_r.Provider, {
		value: t,
		children: e
	});
}
function yr() {
	return o(_r);
}
function br(e, t, n, r, i = !0) {
	let a = yr();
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
function xr({ errors: e }) {
	return e.length ? e.length === 1 ? /* @__PURE__ */ J(x, {
		type: "error",
		title: e[0],
		showIcon: !0,
		style: { marginBottom: 16 }
	}) : /* @__PURE__ */ J(x, {
		type: "error",
		title: "Could not save",
		showIcon: !0,
		style: { marginBottom: 16 },
		description: /* @__PURE__ */ J("ul", {
			style: {
				margin: 0,
				paddingLeft: 20
			},
			children: e.map((e) => /* @__PURE__ */ J("li", { children: e }, e))
		})
	}) : null;
}
//#endregion
//#region src/crud/utils/formErrors.ts
function Sr(e) {
	e.warning("Please fix the errors below.");
}
function Cr(e) {
	return e ? Array.isArray(e) ? e : [e] : [];
}
function wr(e) {
	return Array.isArray(e) ? e.join(", ") : e;
}
function Tr(e, t, n) {
	if (t.has(e)) return !0;
	let r = e.match(/^([^.]+)\.(\d+)\.([^.]+)$/);
	if (!r) return !1;
	let [, i, , a] = r;
	return n.get(i)?.sources.includes(a) ?? !1;
}
function Er(e, t, n) {
	let r = {}, i = [...Cr(e.global)];
	for (let [a, o] of Object.entries(e.fields ?? {})) Tr(a, t, n) ? r[a] = o : i.push(wr(o));
	return {
		fieldErrors: r,
		globalErrors: i
	};
}
function Dr(e, t) {
	for (let [n, r] of Object.entries(t)) e.setError(n, {
		type: "server",
		message: wr(r)
	});
}
function Or(e) {
	let t = dn(e);
	if (t && !/application\/json/i.test(t)) return `non-JSON response (Content-Type: ${t})`;
}
async function kr(e, t, n, r, i) {
	let a = await mn(n);
	if (a != null) {
		let n = e.parseFormError?.({ body: a }, r);
		if (n) {
			let e = new Set(i.payloadFields), r = /* @__PURE__ */ new Map();
			for (let e of i.inlineRegistry) r.set(e.field, e);
			let { fieldErrors: a, globalErrors: o } = Er(n, e, r);
			if (Object.keys(a).length || o.length) return Dr(t, a), {
				handled: !0,
				globalErrors: o
			};
		}
		return {
			handled: !0,
			globalErrors: [ln(a)]
		};
	}
	return un(n) == null ? {
		handled: !1,
		globalErrors: []
	} : {
		handled: !0,
		globalErrors: [ln(null, { hint: Or(n) })]
	};
}
//#endregion
//#region src/crud/utils/getFormValue.ts
function Q(e, t) {
	let n = t.split("."), r = e;
	for (let e of n) {
		if (typeof r != "object" || !r) return;
		r = r[e];
	}
	return r;
}
//#endregion
//#region src/crud/utils/setFormValue.ts
function Ar(e, t, n) {
	let r = t.split("."), i = e;
	for (let e = 0; e < r.length - 1; e++) {
		let t = r[e], n = i[t];
		(typeof n != "object" || !n || Array.isArray(n)) && (i[t] = {}), i = i[t];
	}
	i[r[r.length - 1]] = n;
}
//#endregion
//#region src/crud/utils/buildFormPayload.ts
function jr(e, t) {
	if (t.length === 0) return { ...e };
	let n = {};
	for (let r of t) {
		let t = Q(e, r);
		t !== void 0 && Ar(n, r, t);
	}
	return n;
}
//#endregion
//#region src/crud/utils/buildInlineRowsPayload.ts
function Mr(e, t, n) {
	if (!Array.isArray(e)) return [];
	let r = e.map((e) => {
		if (!e || typeof e != "object") return {};
		let n = e, r = {};
		for (let e of t) {
			let t = Q(n, e);
			t !== void 0 && Ar(r, e, t);
		}
		let i = n.id;
		return i != null && (r.id = i), r;
	});
	return n?.transformRows ? n.transformRows(r) : r;
}
//#endregion
//#region src/crud/utils/hasUploadValues.ts
function Nr(e) {
	return e instanceof Blob ? !0 : Array.isArray(e) ? e.some(Nr) : e && typeof e == "object" ? Object.values(e).some(Nr) : !1;
}
//#endregion
//#region src/crud/utils/uploadReferenceUtils.ts
function Pr(e) {
	return /^https?:\/\//i.test(e) || e.startsWith("/media/");
}
function Fr(e, t) {
	if (!t) return e;
	if (typeof e == "string") return Pr(e) ? void 0 : e;
	if (Array.isArray(e)) return e.map((e) => Fr(e, t)).filter((e) => e !== void 0);
	if (e && typeof e == "object" && !(e instanceof Blob)) {
		let n = {};
		for (let [r, i] of Object.entries(e)) {
			let e = Fr(i, t);
			e !== void 0 && (n[r] = e);
		}
		return n;
	}
	return e;
}
function Ir(e, t = !0) {
	return Fr(e, t);
}
//#endregion
//#region src/crud/utils/toFormData.ts
function Lr(e, t) {
	return /\[[0-9]+\]$/.test(e) ? `${e}${t}` : `${e}.${t}`;
}
function Rr(e, t, n, r) {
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
			if (r.skipExistingUploadUrls && Pr(n)) return;
			e.append(t, n);
			return;
		}
		if (Array.isArray(n)) {
			n.forEach((n, i) => {
				Rr(e, `${t}[${i}]`, n, r);
			});
			return;
		}
		if (typeof n == "object") {
			for (let [i, a] of Object.entries(n)) Rr(e, Lr(t, i), a, r);
			return;
		}
		e.append(t, String(n));
	}
}
function zr(e, t) {
	let n = { skipExistingUploadUrls: t?.skipExistingUploadUrls ?? !0 }, r = new FormData();
	for (let [t, i] of Object.entries(e)) Rr(r, t, i, n);
	return r;
}
//#endregion
//#region src/crud/utils/prepareFormSubmitBody.ts
function Br(e, t) {
	let n = t?.skipExistingUploadUrls ?? !0;
	return Nr(e) ? zr(e, t) : Ir(e, n);
}
//#endregion
//#region src/crud/utils/buildResourceFormSubmitBody.ts
function Vr(e, t, n, r) {
	let i = jr(e, t);
	if (n) for (let t of n) {
		let n = e[t.field], r = t.payloadKey ?? t.field;
		i[r] = Mr(n, t.sources, { transformRows: t.transformRows });
	}
	return Br(i, r);
}
//#endregion
//#region src/crud/utils/useAbortableEffect.ts
function Hr(e, t) {
	s(() => {
		let t = new AbortController();
		return e(t.signal), () => t.abort();
	}, t);
}
//#endregion
//#region src/crud/utils/useFormRecord.ts
function Ur({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, defaultValues: s, enabled: c = !0 }) {
	let [l, u] = d(!r), [f, p] = d(0), m = a(async (a) => {
		if (r || !n) {
			s ? i.reset({ ...s }) : i.reset({}), u(!1);
			return;
		}
		u(!0);
		try {
			let r = await e.getOne(t, n, { signal: a });
			if (a?.aborted) return;
			i.reset(r.data), p((e) => e + 1);
		} catch (e) {
			tn(e) || o.error(e instanceof Error ? e.message : "Load failed");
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
		s
	]);
	return Hr((e) => {
		if (c) return m(e);
	}, [c, m]), {
		loading: l,
		formVersion: f
	};
}
function Wr({ dp: e, resource: t, id: n, isNew: r, form: i, message: o, modal: s, payloadFieldsRef: c, inlineRegistryRef: l, setGlobalErrors: u, onSuccess: f }) {
	let [p, m] = d(!1);
	return {
		onSubmit: a(async (a) => {
			u([]), m(!0);
			try {
				let i = Vr(a, Array.from(c.current), l.current.values()), o, u;
				if (r) o = (await e.create(t, i)).data, u = "Created";
				else if (n) o = (await e.update(t, {
					id: n,
					data: i
				})).data, u = "Updated";
				else return;
				s.success({
					title: u,
					okText: "OK",
					closable: !1,
					maskClosable: !1,
					keyboard: !1,
					onOk: () => {
						f?.(o);
					}
				});
			} catch (n) {
				let { handled: a, globalErrors: s } = await kr(e, i, n, {
					resource: t,
					mutation: r ? "create" : "update",
					inlineFieldPaths: Array.from(l.current.keys())
				}, {
					payloadFields: c.current,
					inlineRegistry: l.current.values()
				});
				a ? (u(s), Sr(o)) : (u([]), o.error(n instanceof Error ? n.message : "Save failed"));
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
			f
		]),
		saving: p
	};
}
//#endregion
//#region src/crud/ResourceRecordForm.tsx
function Gr({ resource: e, id: t, children: r, defaultValues: i, enabled: a = !0, canSave: o = !0, onCancel: s, cancelHref: c, onSuccess: l, loadingMode: p = "overlay" }) {
	let m = t === "new" || !t, h = m ? void 0 : t, g = Zt(), { message: _, modal: v } = S.useApp(), y = u(/* @__PURE__ */ new Set()), b = u(/* @__PURE__ */ new Map()), [x, C] = d([]), T = Ae({ defaultValues: i }), { loading: E, formVersion: D } = Ur({
		dp: g,
		resource: e,
		id: h,
		isNew: m,
		form: T,
		message: _,
		defaultValues: i,
		enabled: a
	}), { onSubmit: O, saving: k } = Wr({
		dp: g,
		resource: e,
		id: h,
		isNew: m,
		form: T,
		message: _,
		modal: v,
		payloadFieldsRef: y,
		inlineRegistryRef: b,
		setGlobalErrors: C,
		onSuccess: l
	}), A = E || k, j = () => {
		T.handleSubmit(O, () => {
			Sr(_);
		})();
	}, N = /* @__PURE__ */ J(w, {
		disabled: A,
		onClick: c ? void 0 : s,
		children: "Cancel"
	}), P = /* @__PURE__ */ J(sr, {
		resource: e,
		isNew: m,
		children: /* @__PURE__ */ J(pr, {
			fieldsRef: y,
			children: /* @__PURE__ */ J(vr, {
				registryRef: b,
				children: /* @__PURE__ */ Y("div", {
					style: { position: "relative" },
					children: [A && p === "overlay" ? /* @__PURE__ */ J("div", {
						style: {
							position: "absolute",
							inset: 0,
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							zIndex: 1
						},
						children: /* @__PURE__ */ J(ae, {})
					}) : null, /* @__PURE__ */ n(Oe, {
						...T,
						key: D
					}, /* @__PURE__ */ Y(M, {
						layout: "vertical",
						onFinish: j,
						style: p === "overlay" ? {
							opacity: A ? .4 : 1,
							pointerEvents: A ? "none" : void 0
						} : void 0,
						children: [
							/* @__PURE__ */ J(xr, { errors: x }),
							r,
							/* @__PURE__ */ J(M.Item, {
								style: {
									marginTop: 16,
									marginBottom: 0
								},
								children: /* @__PURE__ */ Y(V, { children: [/* @__PURE__ */ J(w, {
									type: "primary",
									htmlType: "submit",
									loading: k,
									disabled: A || !o,
									children: "Save"
								}), c ? /* @__PURE__ */ J(f, {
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
	return E && !k && p === "replace" ? /* @__PURE__ */ J(ae, {}) : P;
}
//#endregion
//#region src/crud/ResourceFormModal.tsx
function Kr({ resource: e, editId: t, onClose: n, children: r, title: i, permissions: a, defaultValues: o, width: s = 560, onSuccess: c }) {
	let l = t === "new", u = t != null, d = mt(), f = i ?? (l ? `New ${e}` : `Edit ${e}`), p = a ? Tt(d, a, l ? "add" : "change") : !0;
	return /* @__PURE__ */ J(ee, {
		open: u,
		title: f,
		onCancel: n,
		footer: null,
		destroyOnHidden: !0,
		width: s,
		maskClosable: !1,
		children: /* @__PURE__ */ J(S, { children: /* @__PURE__ */ J(Gr, {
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
function qr({ selectedCount: e, total: t, allPageSelected: n, allMatchingSelected: r, onSelectAllMatching: i, onClearSelection: o, actions: s, onExecute: c, selectedIds: u, running: f = !1 }) {
	let [p, m] = d(), h = l(() => s.map((e) => ({
		value: e.key,
		label: e.label
	})), [s]), g = a(async () => {
		let t = s.find((e) => e.key === p);
		!t || e === 0 || (await c(t, u), m(void 0));
	}, [
		s,
		p,
		c,
		e,
		u
	]), _ = n && !r && t > e;
	return /* @__PURE__ */ Y(V, {
		wrap: !0,
		style: {
			marginBottom: 16,
			width: "100%"
		},
		align: "center",
		children: [
			/* @__PURE__ */ Y(G.Text, {
				type: "secondary",
				children: [
					e,
					" of ",
					t,
					" selected"
				]
			}),
			e > 0 ? /* @__PURE__ */ J(w, {
				type: "link",
				size: "small",
				onClick: o,
				style: { padding: 0 },
				children: "Clear selection"
			}) : null,
			_ ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(G.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ Y(w, {
				type: "link",
				size: "small",
				onClick: i,
				style: { padding: 0 },
				children: [
					"Select all ",
					t,
					" items matching filter"
				]
			})] }) : null,
			r && t > 0 ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(G.Text, {
				type: "secondary",
				children: "·"
			}), /* @__PURE__ */ Y(G.Text, {
				type: "success",
				children: [
					"All ",
					t,
					" items selected"
				]
			})] }) : null,
			/* @__PURE__ */ J(B, {
				placeholder: "Action",
				style: { minWidth: 200 },
				options: h,
				value: p,
				onChange: m,
				disabled: e === 0 || f,
				allowClear: !0
			}),
			/* @__PURE__ */ J(w, {
				type: "primary",
				onClick: () => void g(),
				disabled: !p || e === 0 || f,
				loading: f,
				children: "Go"
			})
		]
	});
}
//#endregion
//#region src/crud/types.ts
var Jr = new Set([
	"page",
	"perPage",
	"sort",
	"create",
	"edit"
]), Yr = 1, Xr = 10;
function Zr(e) {
	if (e.includes(",")) {
		let t = e.split(",").map((e) => e.trim()), n = t.map(Number);
		return n.every((e) => Number.isFinite(e)) ? n : t;
	}
	let t = Number(e);
	return e !== "" && Number.isFinite(t) && String(t) === e ? t : e === "true" ? !0 : e === "false" ? !1 : e;
}
function Qr(e) {
	return e == null || e === "" ? null : Array.isArray(e) ? e.length === 0 ? null : e.map(String).join(",") : String(e);
}
function $r(e) {
	let [t, n] = b(), r = l(() => {
		let n = t.get("page"), r = t.get("perPage"), i = n ? Math.max(1, Number(n) || Yr) : Yr, a = r ? Math.max(1, Number(r) || Xr) : Xr, o = t.getAll("sort"), s = o.length > 0 ? o.flatMap((e) => Wn(e)) : Wn(t.get("sort")), c = { ...e };
		return t.forEach((e, n) => {
			if (Jr.has(n)) return;
			let r = c[n];
			r === void 0 ? t.getAll(n).length > 1 ? c[n] = t.getAll(n).map(Zr) : c[n] = Zr(e) : c[n] = [...Array.isArray(r) ? r : [r], Zr(e)];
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
				e === Xr ? t.delete("perPage") : t.set("perPage", String(e)), t.delete("page");
			});
		},
		setSort: (e) => {
			i((t) => {
				t.delete("sort");
				let n = Gn(e);
				n && t.set("sort", n);
			});
		},
		toggleSort: (e) => {
			i((t) => {
				let n = t.getAll("sort").flatMap((e) => Wn(e)), r = n.findIndex((t) => t.field === e), i;
				i = r < 0 ? [...n, {
					field: e,
					order: "ASC"
				}] : n[r].order === "ASC" ? n.map((e, t) => t === r ? {
					...e,
					order: "DESC"
				} : e) : n.filter((e, t) => t !== r), t.delete("sort");
				let a = Gn(i);
				a && t.set("sort", a);
			});
		},
		setFilter: (e, t) => {
			i((n) => {
				n.delete(e);
				let r = Qr(t);
				r != null && n.set(e, r), n.delete("page");
			});
		},
		setFilters: (e) => {
			i((t) => {
				for (let e of [...t.keys()]) Jr.has(e) || t.delete(e);
				for (let [n, r] of Object.entries(e)) {
					let e = Qr(r);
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
var ei = "ding-list-filters:";
function ti(e) {
	return `${ei}${e}`;
}
function ni(e) {
	try {
		let t = localStorage.getItem(ti(e));
		if (!t) return null;
		let n = JSON.parse(t);
		return !n || typeof n != "object" || Array.isArray(n) ? null : n;
	} catch {
		return null;
	}
}
function ri(e, t) {
	try {
		localStorage.setItem(ti(e), JSON.stringify(t));
	} catch {}
}
function ii(e) {
	return e == null || e === "" ? !1 : Array.isArray(e) ? e.length > 0 : !0;
}
function ai(e) {
	let t = {};
	for (let [n, r] of Object.entries(e)) ii(r) && (t[n] = r);
	return t;
}
//#endregion
//#region src/crud/ResourceList.tsx
var oi = t(null);
function si() {
	return o(oi);
}
function ci(e) {
	return e == null || e === "" ? "—" : String(e);
}
function li(e, t) {
	if (e.length === 0 || !t.showEdit && !t.showQuickEdit) return e;
	let [n, ...r] = e, i = n.render;
	return [{
		...n,
		render: (e, n, r) => {
			let a = i ? i(e, n, r) : ci(e);
			return t.showEdit ? /* @__PURE__ */ J(f, {
				to: `${t.pathPrefix}/${String(n.id)}`,
				className: "ding-admin-row-edit-link",
				children: a
			}) : /* @__PURE__ */ J(w, {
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
function ui({ resource: e, title: t, pathPrefix: n, newPath: r, editMode: i = "page", formChildren: o, actions: s, rowActions: p, headerExtra: m, bulkActions: h, bulkDelete: g = !0, bulkActionsEnabled: _ = !0, permissions: v, queryState: y, queryActions: b }) {
	let x = Zt(), C = mt(), { message: E, modal: D } = S.useApp(), { token: O } = K.useToken(), { columns: k, sortOrders: A, sortPriorities: j } = Yn(), M = u(null), [N, P] = d(), [F, I] = d(!1), [L, R] = d([]), [z, ee] = d(0), [ne, re] = d(() => /* @__PURE__ */ new Set()), [ie, B] = d(!1), ae = r ?? `${n}/new`, H = Tt(C, v, "add"), oe = Tt(C, v, "change"), U = Tt(C, v, "delete"), ce = oe && (i === "page" || i === "both") && s?.edit !== !1, W = oe && (i === "modal" || i === "both") && s?.quickEdit !== !1, le = U && s?.delete !== !1, ue = ce || W || le || p, pe = a(() => {
		re(/* @__PURE__ */ new Set());
	}, []), me = l(() => {
		if (!_) return [];
		let t = [];
		return g && U && t.push({
			key: "__delete",
			label: "Delete selected",
			confirm: (e) => `Delete ${e.length} selected item(s)? This cannot be undone.`,
			execute: async (t, { reload: n, clearSelection: r }) => {
				await Promise.all(t.map((t) => x.delete(e, t))), r(), n(), E.success(`Deleted ${t.length} item(s)`);
			}
		}), [...t, ...h ?? []];
	}, [
		_,
		g,
		U,
		h,
		x,
		e,
		E
	]), he = me.length > 0, ge = ne.size;
	c(() => {
		let e = M.current;
		if (!e) return;
		let t = e.closest(".ding-admin-scroll");
		t?.classList.add("ding-admin-resource-list-scroll");
		let n = () => {
			if (e.clientHeight <= 0) return;
			let t = e.querySelector(".ding-admin-resource-list-pagination"), n = e.querySelector(".ant-table-header"), r = t?.offsetHeight ?? 0, i = t ? parseFloat(getComputedStyle(t).marginTop) + parseFloat(getComputedStyle(t).marginBottom) : 0, a = n?.offsetHeight ?? 0, o = e.querySelector(".ant-table-body"), s = o && o.scrollWidth > o.clientWidth ? o.offsetHeight - o.clientHeight : 0, c = Math.max(120, Math.floor(e.clientHeight - a - r - i - s - 8));
			P((e) => e === c ? e : c);
		};
		n();
		let r = new ResizeObserver(() => n());
		return r.observe(e), window.addEventListener("resize", n), () => {
			t?.classList.remove("ding-admin-resource-list-scroll"), r.disconnect(), window.removeEventListener("resize", n);
		};
	}, [
		he,
		ge,
		z,
		F
	]);
	let _e = L.length > 0 && L.every((e) => ne.has(e.id)), ve = z > 0 && ge >= z, ye = l(() => L.filter((e) => ne.has(e.id)).map((e) => e.id), [L, ne]), be = a((e) => {
		re((t) => {
			let n = new Set(t), r = L.map((e) => e.id);
			for (let t of r) e.includes(t) || n.delete(t);
			for (let t of e) n.add(t);
			return n;
		});
	}, [L]), xe = a(async () => {
		if (!(z <= 0)) {
			B(!0);
			try {
				let t = y.sort.length === 0 ? void 0 : y.sort.length === 1 ? y.sort[0] : y.sort, n = await x.getList(e, {
					pagination: {
						page: 1,
						perPage: z
					},
					sort: t,
					filter: y.filter
				});
				re(new Set(n.data.map((e) => e.id)));
			} catch (e) {
				E.error(e instanceof Error ? e.message : "Load failed");
			} finally {
				B(!1);
			}
		}
	}, [
		x,
		e,
		z,
		y.sort,
		y.filter,
		E
	]), Se = a((e) => {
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
	}, [b, y.sort.length]), Ce = l(() => {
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
		I(!0);
		try {
			let n = await x.getList(e, {
				...Ce,
				signal: t
			});
			if (t?.aborted) return;
			R(n.data), ee(n.total);
		} catch (e) {
			tn(e) || E.error(e instanceof Error ? e.message : "Load failed");
		} finally {
			t?.aborted || I(!1);
		}
	}, [
		x,
		e,
		Ce,
		E
	]);
	Hr((e) => X(e), [X]);
	let we = l(() => ({
		reload: () => void X(),
		clearSelection: pe
	}), [X, pe]), Te = a(async (e, t) => {
		if (e.confirm) {
			let n = typeof e.confirm == "function" ? await e.confirm(t, we) : e.confirm;
			if (n === !1 || !await new Promise((t) => {
				D.confirm({
					title: n,
					okType: e.key === "__delete" ? "danger" : "primary",
					onOk: () => t(!0),
					onCancel: () => t(!1)
				});
			})) return;
		}
		B(!0);
		try {
			await e.execute(t, we);
		} catch (e) {
			E.error(e instanceof Error ? e.message : "Action failed");
		} finally {
			B(!1);
		}
	}, [
		we,
		D,
		E
	]), Ee = a(async (t) => {
		if (U && await new Promise((e) => {
			D.confirm({
				title: "Delete this item? This cannot be undone.",
				okType: "danger",
				onOk: () => e(!0),
				onCancel: () => e(!1)
			});
		})) try {
			await x.delete(e, t.id), E.success("Deleted"), X();
		} catch (e) {
			E.error(e instanceof Error ? e.message : "Delete failed");
		}
	}, [
		U,
		x,
		e,
		X,
		E,
		D
	]), De = l(() => {
		let e = k.map((e) => {
			let t = e.buildColumn();
			if (e.sortable) {
				let n = A.get(e.source), r = j.get(e.source), i = n === "ASC" ? "ascend" : n === "DESC" ? "descend" : void 0, a = i == null ? void 0 : /* @__PURE__ */ Y("span", {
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
					}), J(i === "ascend" ? fe : de, { style: { fontSize: 11 } })]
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
		if (!ue) return li(e, {
			showEdit: ce,
			showQuickEdit: W,
			pathPrefix: n,
			openEditModal: b.openEditModal
		});
		let t = {
			reload: () => void X(),
			openEditModal: b.openEditModal
		}, r = {
			title: "Actions",
			key: "__actions",
			width: i === "both" ? 200 : 160,
			render: (e, r) => /* @__PURE__ */ Y(V, {
				size: "small",
				wrap: !0,
				children: [
					ce ? /* @__PURE__ */ J(f, {
						to: `${n}/${String(r.id)}`,
						children: "Edit"
					}) : null,
					W ? /* @__PURE__ */ J(w, {
						type: "link",
						size: "small",
						style: { padding: 0 },
						onClick: () => b.openEditModal(r.id),
						children: i === "both" ? "Quick edit" : "Edit"
					}) : null,
					le ? /* @__PURE__ */ J(w, {
						type: "link",
						danger: !0,
						size: "small",
						onClick: () => void Ee(r),
						style: { padding: 0 },
						children: "Delete"
					}) : null,
					p?.(r, t)
				]
			})
		};
		return li([...e, r], {
			showEdit: ce,
			showQuickEdit: W,
			pathPrefix: n,
			openEditModal: b.openEditModal
		});
	}, [
		k,
		ue,
		ce,
		W,
		le,
		i,
		n,
		Ee,
		A,
		j,
		b,
		p,
		X
	]), Oe = a((e, t) => {
		if (t !== y.perPage) {
			b.setPerPage(t);
			return;
		}
		e !== y.page && b.setPage(e);
	}, [
		b,
		y.page,
		y.perPage
	]), ke = o && (y.createModal || y.editId != null) && (i === "modal" || i === "both");
	return /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ Y(T, {
		title: /* @__PURE__ */ J(G.Title, {
			level: 5,
			style: { margin: 0 },
			children: t
		}),
		extra: m || H ? /* @__PURE__ */ Y(V, { children: [m, H ? i === "modal" || i === "both" ? /* @__PURE__ */ Y(q, { children: [i === "both" ? /* @__PURE__ */ J(f, {
			to: ae,
			children: /* @__PURE__ */ J(w, { children: "New page" })
		}) : null, /* @__PURE__ */ J(w, {
			type: "primary",
			onClick: () => b.openCreateModal(),
			children: "New"
		})] }) : /* @__PURE__ */ J(f, {
			to: ae,
			children: /* @__PURE__ */ J(w, {
				type: "primary",
				children: "New"
			})
		}) : null] }) : null,
		children: [he ? /* @__PURE__ */ J(qr, {
			selectedCount: ge,
			total: z,
			allPageSelected: _e,
			allMatchingSelected: ve,
			onSelectAllMatching: () => void xe(),
			onClearSelection: pe,
			actions: me,
			onExecute: Te,
			selectedIds: [...ne],
			running: ie || F
		}) : null, /* @__PURE__ */ Y("div", {
			ref: M,
			className: "ding-admin-resource-list-table",
			style: {
				"--ding-scroll-thumb": O.colorTextQuaternary,
				"--ding-scroll-thumb-hover": O.colorTextTertiary
			},
			children: [/* @__PURE__ */ J(se, {
				rowKey: "id",
				loading: F,
				columns: De,
				dataSource: L,
				scroll: {
					x: "max-content",
					...N ? { y: N } : {}
				},
				rowSelection: he ? {
					selectedRowKeys: ye,
					onChange: be,
					preserveSelectedRowKeys: !0
				} : void 0,
				pagination: !1,
				onChange: (e, t, n) => {
					Se(n);
				}
			}), /* @__PURE__ */ J("div", {
				className: "ding-admin-resource-list-pagination",
				children: /* @__PURE__ */ J(te, {
					current: y.page,
					pageSize: y.perPage,
					total: z,
					showSizeChanger: !0,
					onChange: Oe
				})
			})]
		})]
	}), ke ? /* @__PURE__ */ J(Kr, {
		resource: e,
		editId: y.createModal ? "new" : y.editId,
		onClose: () => {
			b.closeModal(), X();
		},
		children: o
	}) : null] });
}
function di({ resource: e, title: t, pathPrefix: n, newPath: r, staticFilter: i, textFilterDebounceMs: o, editMode: c = "page", syncQueryParams: u = !0, children: d, formChildren: f, actions: p, rowActions: m, headerExtra: h, bulkActions: g, bulkDelete: v, bulkActionsEnabled: y, permissions: b }) {
	let [x, S] = $r(i), { pathname: C } = _(), w = l(() => {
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
		t == null || t === "" || Array.isArray(t) && t.length === 0 ? delete n[e] : n[e] = t, ri(C, ai(n)), S.setFilter(e, t);
	}, [
		u,
		S,
		w,
		C
	]), E = a(() => {
		u && (ri(C, {}), S.setFilters({}));
	}, [
		u,
		S,
		C
	]);
	s(() => {
		if (!u) return;
		if (Object.keys(ai(w)).length > 0) {
			ri(C, ai(w));
			return;
		}
		let e = ni(C);
		e && Object.keys(ai(e)).length > 0 && S.setFilters(ai(e));
	}, [u, C]);
	let D = l(() => ({
		filterValues: w,
		setFilterValue: T
	}), [w, T]);
	return /* @__PURE__ */ J(oi.Provider, {
		value: D,
		children: /* @__PURE__ */ J(rr, {
			values: w,
			setFilterValue: T,
			clearFilters: E,
			textFilterDebounceMs: o,
			children: /* @__PURE__ */ J(Jn, {
				toggleSort: S.toggleSort,
				sort: x.sort,
				children: /* @__PURE__ */ Y("div", {
					className: "ding-admin-resource-list-root",
					children: [d, /* @__PURE__ */ J(ui, {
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
function fi() {
	let e = ir();
	if (!e || e.filters.length === 0) return null;
	let t = Object.values(e.values).some(ii);
	return /* @__PURE__ */ Y(V, {
		wrap: !0,
		size: "middle",
		style: { marginBottom: 16 },
		align: "end",
		children: [e.filters.map((t) => /* @__PURE__ */ Y(V, {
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
		}, t.key)), t ? /* @__PURE__ */ J(w, {
			type: "link",
			onClick: e.clearFilters,
			style: { paddingInline: 0 },
			children: "Clear filters"
		}) : null]
	});
}
function pi({ children: e }) {
	return /* @__PURE__ */ Y(q, { children: [e, /* @__PURE__ */ J(fi, {})] });
}
//#endregion
//#region src/crud/ResourceForm.tsx
function mi({ resource: e, title: t, listPath: n, children: r, defaultValues: i, onSaved: a, stayOnPage: o, permissions: c }) {
	let { id: l } = y(), u = l === "new" || !l, d = mt(), p = v(), { token: m } = K.useToken();
	s(() => {
		c && (Tt(d, c, u ? "add" : "change") || p(n, { replace: !0 }));
	}, [
		c,
		u,
		d,
		p,
		n
	]);
	let h = c ? Tt(d, c, u ? "add" : "change") : !0;
	return /* @__PURE__ */ J(T, {
		title: /* @__PURE__ */ Y(V, { children: [/* @__PURE__ */ Y(f, {
			to: n,
			style: { color: m.colorText },
			children: [/* @__PURE__ */ J(ue, {}), " Back"]
		}), /* @__PURE__ */ J(G.Title, {
			level: 5,
			style: { margin: 0 },
			children: t
		})] }),
		children: /* @__PURE__ */ J(Gr, {
			resource: e,
			id: l,
			defaultValues: i,
			canSave: h,
			cancelHref: n,
			onCancel: () => p(n),
			onSuccess: (e) => {
				a?.(e), o || p(n);
			},
			children: r
		})
	});
}
//#endregion
//#region src/crud/HiddenSources.tsx
var hi = t(/* @__PURE__ */ new Set());
function gi(e, t, n) {
	return !!t || n.has(e);
}
function _i() {
	return o(hi);
}
function vi({ sources: e, children: t }) {
	let n = l(() => e instanceof Set ? e : new Set(e), [e]);
	return n.size === 0 ? t : /* @__PURE__ */ J(hi.Provider, {
		value: n,
		children: t
	});
}
//#endregion
//#region src/crud/utils/nestedFieldPath.ts
function yi(e, t, n) {
	return `${e}.${t}.${n}`;
}
//#endregion
//#region src/crud/InlineFormSet.tsx
function bi(e, t) {
	let n = {};
	for (let r of e) Ar(n, r, t ? Q(t, r) : void 0);
	return n;
}
function xi(e, t, n) {
	let { control: r } = je(), { fields: i, append: a, remove: o } = ke({
		control: r,
		name: e,
		keyName: "rowKey"
	});
	return {
		fields: i,
		remove: o,
		appendEmpty: () => a(bi(t, n))
	};
}
function Si({ field: e, label: t, payloadKey: n, transformRows: r, columns: i, defaultRow: a }) {
	let o = l(() => i.map((e) => e.source), [i]), { fields: s, remove: c, appendEmpty: u } = xi(e, o, a);
	hr(e), br(e, o, n, r);
	let d = l(() => i.map((t) => ({
		title: t.label ?? t.source,
		key: t.source,
		width: t.width,
		onHeaderCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		onCell: () => t.minWidth == null ? {} : { style: { minWidth: t.minWidth } },
		render: (n, r, i) => t.cell({
			name: yi(e, i, t.source),
			index: i,
			field: e
		})
	})), [i, e]);
	return /* @__PURE__ */ Y("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ J(G.Title, {
				level: 5,
				children: t ?? "Related items"
			}),
			/* @__PURE__ */ J(se, {
				size: "small",
				pagination: !1,
				scroll: { x: "max-content" },
				dataSource: s.map((e) => ({
					...e,
					key: e.rowKey
				})),
				columns: [...d, {
					title: "",
					key: "__remove",
					width: 80,
					render: (e, t, n) => /* @__PURE__ */ J(w, {
						type: "link",
						danger: !0,
						size: "small",
						onClick: () => c(n),
						children: "Remove"
					})
				}]
			}),
			/* @__PURE__ */ J(w, {
				type: "dashed",
				style: { marginTop: 8 },
				onClick: u,
				children: "Add row"
			})
		]
	});
}
function Ci({ field: e, label: t, payloadKey: n, transformRows: r, sources: i, renderRow: a, getCardTitle: o, footer: s, defaultRow: c }) {
	let { fields: l, remove: u, appendEmpty: d } = xi(e, i, c);
	return hr(e), br(e, i, n, r), /* @__PURE__ */ Y("div", {
		style: { marginTop: 24 },
		children: [
			/* @__PURE__ */ J(G.Title, {
				level: 5,
				children: t ?? "Related items"
			}),
			/* @__PURE__ */ J(V, {
				orientation: "vertical",
				size: "middle",
				style: { width: "100%" },
				children: l.map((t, n) => {
					let r = {
						field: e,
						index: n,
						name: (t) => yi(e, n, t)
					};
					return /* @__PURE__ */ J(T, {
						size: "small",
						title: o?.(r) ?? `Item ${n + 1}`,
						extra: /* @__PURE__ */ J(w, {
							type: "link",
							danger: !0,
							size: "small",
							onClick: () => u(n),
							children: "Remove"
						}),
						children: a(r)
					}, t.rowKey);
				})
			}),
			/* @__PURE__ */ J(w, {
				type: "dashed",
				style: { marginTop: 8 },
				onClick: d,
				children: "Add item"
			}),
			s
		]
	});
}
//#endregion
//#region src/crud/utils/formSectionErrors.ts
function wi(e, t, n) {
	for (let r of e) if (t(r, n).invalid) return !0;
	return !1;
}
function Ti(e) {
	let t = u([]);
	for (; t.current.length < e;) t.current.push({ current: /* @__PURE__ */ new Set() });
	return t.current.length > e && (t.current.length = e), t.current;
}
function Ei(e, t) {
	let { control: n, getFieldState: r, setFocus: i } = je(), a = Me({ control: n }), o = u(0), c = u(0);
	s(() => {
		if (a.submitCount === 0) return;
		let n = Object.keys(a.errors).length, s = a.submitCount !== o.current, l = !s && n > 0 && c.current === 0;
		if (o.current = a.submitCount, c.current = n, !s && !l || n === 0) return;
		let u = e.findIndex((e) => wi(e.current, r, a));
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
function Di(e) {
	return null;
}
function Oi(e) {
	return i(e) && e.type === Di;
}
function ki({ children: t, defaultActiveKey: n, activeKey: r, onChange: i, ...o }) {
	let { token: s } = K.useToken(), c = l(() => e.toArray(t).filter(Oi).map((e, t) => ({
		key: e.key ?? String(t),
		label: e.props.label,
		disabled: e.props.disabled,
		children: e.props.children
	})), [t]), u = Ti(c.length), f = r !== void 0, [p, m] = d(() => n ?? c[0]?.key ?? "0"), h = f ? r : p, g = a((e) => {
		f || m(e), i?.(e);
	}, [f, i]);
	Ei(u, a((e) => {
		let t = c[e]?.key;
		t != null && g(t);
	}, [g, c]));
	let { control: _, getFieldState: v } = je(), y = Me({ control: _ });
	return /* @__PURE__ */ J(U, {
		destroyOnHidden: !1,
		items: l(() => c.map((e, t) => {
			let n = wi(u[t].current, v, y);
			return {
				key: e.key,
				label: n ? /* @__PURE__ */ J("span", {
					style: { color: s.colorError },
					children: e.label
				}) : e.label,
				disabled: e.disabled,
				children: /* @__PURE__ */ J(ur, {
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
function Ai(e) {
	return null;
}
function ji(e) {
	return i(e) && e.type === Ai;
}
function Mi({ children: t, initialStep: n = 0, showNavigation: r = !0, allowStepSelect: i = !1, stepsStyle: o, navigationStyle: s, size: c, direction: u, type: f, status: p }) {
	let m = l(() => e.toArray(t).filter(ji), [t]), h = Ti(m.length), [g, _] = d(n), v = m.length - 1;
	Ei(h, _);
	let { control: y, getFieldState: b } = je(), x = Me({ control: y }), S = l(() => m.map((e, t) => {
		let n = wi(h[t].current, b, x);
		return {
			title: e.props.title,
			description: e.props.description,
			status: n ? "error" : void 0
		};
	}), [
		x,
		b,
		h,
		m
	]), C = a((e) => {
		_(e);
	}, []);
	return /* @__PURE__ */ Y(q, { children: [
		/* @__PURE__ */ J(H, {
			current: g,
			items: S,
			style: {
				marginBottom: 24,
				...o
			},
			onChange: i ? C : void 0,
			size: c,
			direction: u,
			type: f,
			status: p
		}),
		m.map((e, t) => /* @__PURE__ */ J("div", {
			style: { display: g === t ? void 0 : "none" },
			children: /* @__PURE__ */ J(ur, {
				sourcesRef: h[t],
				children: e.props.children
			})
		}, e.key ?? String(t))),
		r && m.length > 1 ? /* @__PURE__ */ Y(V, {
			style: {
				marginTop: 16,
				...s
			},
			children: [/* @__PURE__ */ J(w, {
				disabled: g === 0,
				onClick: () => _((e) => e - 1),
				children: "Previous"
			}), /* @__PURE__ */ J(w, {
				type: "primary",
				disabled: g === v,
				onClick: () => _((e) => e + 1),
				children: "Next"
			})]
		}) : null
	] });
}
//#endregion
//#region src/crud/utils/shouldRegisterSourceInPayload.ts
function Ni(e, t) {
	return t == null || t === e;
}
//#endregion
//#region src/crud/fields/FieldWrapper.tsx
function $({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, children: s }) {
	let c = t ?? e, l = Ni(e, t), u = gi(e, o, _i()), { control: d } = je(), f = cr(), p = a ? void 0 : n ?? e, m = n ?? e;
	return hr(e, l), gr(e, l), u ? /* @__PURE__ */ J(De, {
		name: c,
		control: d,
		render: () => /* @__PURE__ */ J(q, {})
	}) : /* @__PURE__ */ J(De, {
		name: c,
		control: d,
		rules: {
			required: r ? `${m} is required` : !1,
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
function Pi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c }) {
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
function Fi({ source: e, name: t, label: n, required: r, rules: i, placeholder: a, inputStyle: o, hideLabel: s, hidden: c, rows: l = 4, maxLength: u, showCount: d, autoSize: f }) {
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
function Ii({ source: e, name: t, label: n, required: r, rules: i, min: a, max: o, step: s, inputStyle: c, hideLabel: l, hidden: u }) {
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
function Li({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, disabled: s }) {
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
var Ri = /* @__PURE__ */ Ue((/* @__PURE__ */ Ve(((e, t) => {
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
Pe.extend(Ri.default);
function zi(e, t) {
	if (e == null || e === "") return null;
	if (Pe.isDayjs(e)) return e;
	let n = Pe(String(e), t, !0);
	return n.isValid() ? n : Pe(String(e)).isValid() ? Pe(String(e)) : null;
}
//#endregion
//#region src/crud/fields/DateField.tsx
var Bi = "YYYY-MM-DD", Vi = `${Bi} HH:mm:ss`, Hi = [
	Bi,
	Vi,
	"YYYY-MM-DDTHH:mm:ss",
	"YYYY-MM-DDTHH:mm:ssZ"
];
function Ui({ source: e, name: t, label: n, required: r, rules: i, showTime: a, hideLabel: o, hidden: s }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: o,
		hidden: s,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(O, {
			value: zi(e, a ? [...Hi, Vi] : Hi),
			onChange: (e) => t(e ? e.format(a ? Vi : Bi) : null),
			onBlur: n,
			showTime: a,
			disabled: r,
			format: a ? Vi : Bi,
			style: { width: "100%" }
		})
	});
}
//#endregion
//#region src/crud/fields/DateTimeField.tsx
function Wi(e) {
	return /* @__PURE__ */ J(Ui, {
		showTime: !0,
		...e
	});
}
//#endregion
//#region src/crud/fields/TimeField.tsx
var Gi = "HH:mm:ss", Ki = [
	Gi,
	"HH:mm",
	"H:mm:ss",
	"H:mm"
];
function qi({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, format: s = Gi }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, onBlur: n, disabled: r }) => /* @__PURE__ */ J(ce, {
			value: zi(e, Ki),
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
function Ji({ source: e, name: t, label: n, required: r, rules: i, choices: a, mode: o, hideLabel: s, hidden: c }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: s,
		hidden: c,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(B, {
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
function Yi({ source: e, name: t, label: n, required: r, rules: i, autoComplete: a, hideLabel: o, hidden: s }) {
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
function Xi({ source: e, name: t, label: n, required: r, rules: i, confirmSource: a, confirmLabel: o = "Confirm password", autoComplete: s = "new-password", hideLabel: c, hidden: l }) {
	let u = Ne({
		name: t ?? e,
		disabled: !a
	});
	return a ? /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ J(Yi, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		autoComplete: s,
		hideLabel: c,
		hidden: l
	}), /* @__PURE__ */ J(Yi, {
		source: a,
		label: o,
		required: r,
		autoComplete: s,
		hideLabel: c,
		rules: { validate: (e) => !u || e === u || "Passwords do not match" },
		hidden: l
	})] }) : /* @__PURE__ */ J(Yi, {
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
function Zi(e, t) {
	return typeof e == "object" && !!e && !Array.isArray(e) && t in e;
}
function Qi(e, t) {
	if (!(e == null || e === "")) {
		if (Zi(e, t)) {
			let n = e[t];
			return typeof n == "string" || typeof n == "number" ? n : void 0;
		}
		if (typeof e == "string" || typeof e == "number") return e;
	}
}
function $i(e, t) {
	return Array.isArray(e) ? e.map((e) => Qi(e, t)).filter((e) => e != null) : [];
}
function ea(e, t) {
	return e == null ? [] : (Array.isArray(e) ? e : [e]).filter((e) => e != null && e !== "").map((e) => Zi(e, t) ? e[t] : e);
}
function ta(e, t, n) {
	let r = [];
	if (t != null && (Array.isArray(t) ? r.push(...t.filter((e) => Zi(e, n))) : Zi(t, n) && r.push(t)), e == null) return r;
	let i = Array.isArray(e) ? e : [e];
	for (let e of i) Zi(e, n) && r.push(e);
	return r;
}
function na(e, t) {
	return typeof t == "function" ? t(e) : String(e[t] ?? "");
}
function ra(e, t, n) {
	return e.map((e) => ({
		label: na(e, t),
		value: e[n],
		record: e
	}));
}
function ia(e, t) {
	let n = /* @__PURE__ */ new Map();
	for (let t of e) n.set(t.value, t);
	for (let e of t) n.set(e.value, e);
	return Array.from(n.values());
}
function aa(e, t) {
	return e.filter((e) => !t.some((t) => t.value === e));
}
function oa(e, t, n) {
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
function sa(e, t) {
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
function ca(e, t, n = []) {
	return ia(n, e.filter((e) => t.some((t) => e.value === t)));
}
//#endregion
//#region src/crud/utils/resolveLabelSourcePath.ts
function la(e, t, n) {
	if (e.includes(".")) return e;
	let r = t || n, i = r.lastIndexOf(".");
	return i === -1 ? e : `${r.slice(0, i)}.${e}`;
}
//#endregion
//#region src/crud/utils/useFormPathValue.ts
function ua(e) {
	let { control: t, getValues: n } = je(), r = Ne({ control: t });
	if (e) return Q(r && Object.keys(r).length > 0 ? r : n(), e);
}
function da(e = {}) {
	let t = e.popupMatchSelectWidth ?? !1;
	return t === !1 ? {
		popupMatchSelectWidth: !1,
		styles: { popup: { root: { minWidth: e.popupMinWidth ?? 360 } } }
	} : { popupMatchSelectWidth: t };
}
//#endregion
//#region src/crud/utils/referenceSelectNotFoundContent.tsx
function fa(e) {
	return e ? /* @__PURE__ */ J(ae, { size: "small" }) : void 0;
}
//#endregion
//#region src/crud/utils/referenceSelectSelectedProps.ts
function pa(e, t, n) {
	return {
		loading: e || t,
		disabled: !!(n || t)
	};
}
function ma(e, t, n) {
	return e ? n : t;
}
//#endregion
//#region src/crud/utils/useChoices.ts
var ha = 20, ga = 300, _a = /* @__PURE__ */ new Map(), va = /* @__PURE__ */ new Map();
function ya(e, t) {
	return typeof e == "function" ? `fn:${t ?? ""}` : Array.isArray(e) ? `static:${e.length}` : `res:${e.resource}:${JSON.stringify(e.filter ?? {})}:${t ?? ""}`;
}
async function ba(e, t, n, r, i) {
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
			perPage: ha
		}
	})).data.map((e) => ({
		label: na(e, n),
		value: e[r],
		record: e
	}));
}
function xa(e, t, n, r, i, a) {
	let o = ya(e, i);
	if (a) {
		let e = _a.get(o);
		if (e && !i) return Promise.resolve(e);
	}
	let s = va.get(o);
	if (s) return s;
	let c = ba(e, t, n, r, i).then((e) => (a && !i && _a.set(o, e), e)).finally(() => {
		va.delete(o);
	});
	return va.set(o, c), c;
}
function Sa(e, t, n = "name", r = "id", i, o = {}) {
	let c = Zn(i, i ? ga : 0), { lazy: f = !1, active: p = !1, selectedValues: m, selectedRecords: h, selectedLabels: g, fetchSelected: _ = !0, cache: v } = o, y = v ?? !f, b = Zt(), x = l(() => {
		if (e) return e;
		if (t) return {
			resource: t,
			filter: c ? { q: c } : void 0
		};
	}, [
		e,
		t,
		c
	]), S = x ? ya(x, c) : void 0, C = l(() => ea(m, r), [m, r]), w = l(() => ra(ta(m, h, r), n, r), [
		m,
		h,
		n,
		r
	]), T = u(/* @__PURE__ */ new Map()), E = l(() => (T.current = oa(C, g, T.current), sa(C, T.current)), [C, g]), D = l(() => ia(w, E), [w, E]), O = !!(x && (!f || p || Array.isArray(x))), [k, A] = d(() => D.length ? D : !S || c || f || !y ? [] : _a.get(S) ?? []), [j, M] = d(() => O ? !y || !S || c ? !!x : !_a.has(S) : !1), [N, P] = d(() => !!(_ && t && aa(C, D).length)), F = u(k);
	F.current = k;
	let I = u(C);
	I.current = C;
	let L = u(0);
	s(() => {
		D.length && A((e) => ia(e, D));
	}, [D]);
	let R = a(async () => {
		let e = ++L.current, t = () => e === L.current;
		if (!x || !O) {
			!x && t() && A(D), t() && M(!1);
			return;
		}
		if (y) {
			let e = ya(x, c), t = _a.get(e);
			if (t && !c) {
				A((e) => ia(ca(e, I.current, D), t)), M(!1);
				return;
			}
		}
		M(!0), f && A((e) => ca(e, I.current, D));
		try {
			let e = await xa(x, b, n, r, c, y);
			if (!t()) return;
			A((t) => ia(ca(t, I.current, D), e));
		} catch {
			if (!t()) return;
			!C.length && !D.length ? A([]) : f && A((e) => ca(e, I.current, D));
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
		R();
	}, [R]), s(() => {
		f && !p && !i && (A((e) => ca(e, C, D)), M(!1));
	}, [
		f,
		p,
		i,
		D,
		C
	]), s(() => {
		if (!_ || !t || !C.length) {
			P(!1);
			return;
		}
		let e = aa(C, ia(D, F.current));
		if (!e.length) {
			P(!1);
			return;
		}
		let i = !1;
		return P(!0), (async () => {
			let a = [];
			for (let i of e) try {
				let e = (await b.getOne(t, i)).data;
				a.push({
					label: na(e, n),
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
				return t.length ? ia(e, t) : e;
			}), P(!1));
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
	let z = a((e) => k.find((t) => t.value === e)?.label ?? String(e ?? "—"), [k]);
	return {
		options: k,
		loading: j,
		selectedLoading: N,
		labelForValue: z,
		labelsForValues: a((e) => e?.length ? e.map((e) => z(e)).join(", ") : "—", [z]),
		optionForValue: a((e) => k.find((t) => t.value === e), [k]),
		reload: R
	};
}
//#endregion
//#region src/crud/fields/ReferenceInputActions.tsx
function Ca({ reference: e, referenceForm: t, referencePermissions: n, referenceTitle: r, referenceDefaultValues: i, referenceModalWidth: a, selectedId: o, disabled: s, onCreated: c, onUpdated: l }) {
	let u = mt(), f = r ?? e, p = !!(e && t) && Tt(u, n, "add"), m = !!(e && t && o != null && o !== "") && Tt(u, n, "change"), [h, g] = d(null);
	return !p && !m ? null : /* @__PURE__ */ Y(q, { children: [/* @__PURE__ */ Y(V, {
		size: 4,
		children: [p ? /* @__PURE__ */ J(W, {
			title: `Add ${f ?? "record"}`,
			children: /* @__PURE__ */ J(w, {
				type: "default",
				icon: /* @__PURE__ */ J(Se, {}),
				disabled: s,
				"aria-label": `Add ${f ?? "record"}`,
				onClick: () => g("new")
			})
		}) : null, m ? /* @__PURE__ */ J(W, {
			title: `Edit ${f ?? "record"}`,
			children: /* @__PURE__ */ J(w, {
				type: "default",
				icon: /* @__PURE__ */ J(ge, {}),
				disabled: s,
				"aria-label": `Edit ${f ?? "record"}`,
				onClick: () => g(String(o))
			})
		}) : null]
	}), e && t && h != null ? /* @__PURE__ */ J(Kr, {
		resource: e,
		editId: h,
		onClose: () => g(null),
		title: h === "new" ? `New ${f ?? e}` : `Edit ${f ?? e}`,
		permissions: n,
		defaultValues: h === "new" ? i : void 0,
		width: a,
		onSuccess: (e) => {
			let t = e;
			h === "new" ? c?.(t) : l?.(t);
		},
		children: t
	}) : null] });
}
//#endregion
//#region src/crud/fields/ReferenceField.tsx
function wa({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, disabled: a, inputStyle: o, onValueChange: s, lazy: c = !0, fetchSelected: u = !0, value: f, onChange: p, fieldName: m, selectedRecords: h, selectedLabels: g, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let [T, E] = d(), [D, O] = d(!1), k = D || !!T, A = Qi(f, r), { options: j, loading: M, selectedLoading: N, optionForValue: P, reload: F } = Sa(t, e, n, r, i ? T : void 0, {
		lazy: c,
		active: k,
		selectedValues: f,
		selectedRecords: h,
		selectedLabels: g,
		fetchSelected: u
	}), I = pa(M, N, a), L = l(() => j.map((e) => ({
		label: e.label,
		value: e.value
	})), [j]), R = (e) => {
		let t = e[r];
		p(t), s?.(t, {
			label: na(e, n),
			value: t,
			record: e
		}, { name: m }), F();
	}, z = /* @__PURE__ */ J(B, {
		...da({
			popupMatchSelectWidth: C,
			popupMinWidth: w
		}),
		value: ma(N, A, void 0),
		onChange: (e) => {
			let t = e ?? null;
			p(t), s?.(t, P(e), { name: m });
		},
		options: L,
		loading: I.loading,
		notFoundContent: fa(I.loading),
		showSearch: i,
		filterOption: i ? !1 : void 0,
		onSearch: i ? E : void 0,
		onOpenChange: (e) => {
			O(e), e || E(void 0);
		},
		allowClear: !0,
		disabled: I.disabled,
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
		}), /* @__PURE__ */ J(Ca, {
			reference: e,
			referenceForm: _,
			referencePermissions: v,
			referenceTitle: y,
			referenceDefaultValues: b,
			referenceModalWidth: x,
			selectedId: A,
			disabled: I.disabled,
			onCreated: R,
			onUpdated: () => void F()
		})]
	}) : z;
}
function Ta({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, disabled: u, hideLabel: d, hidden: f, inputStyle: p, onValueChange: m, lazy: h = !0, recordSource: g, labelSource: _, fetchSelected: v = !0, referenceForm: y, referencePermissions: b, referenceTitle: x, referenceDefaultValues: S, referenceModalWidth: C, referenceActions: w = !0, popupMatchSelectWidth: T, popupMinWidth: E }) {
	let D = ua(g), O = ua(_ ? la(_, t, e) : void 0);
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: d,
		hidden: f,
		children: ({ value: e, onChange: t, disabled: n, name: s }) => /* @__PURE__ */ J(wa, {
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
function Ea({ reference: e, choices: t, optionLabel: n = "name", optionValue: r = "id", search: i, lazy: a = !0, fetchSelected: o = !0, value: s, onChange: c, disabled: u, selectedRecords: f, selectedLabels: p, referenceForm: m, referencePermissions: h, referenceTitle: g, referenceDefaultValues: _, referenceModalWidth: v, referenceActions: y = !0, popupMatchSelectWidth: b, popupMinWidth: x }) {
	let [S, C] = d(), [w, T] = d(!1), E = w || !!S, D = $i(s, r), { options: O, loading: k, selectedLoading: A, reload: j } = Sa(t, e, n, r, i ? S : void 0, {
		lazy: a,
		active: E,
		selectedValues: s,
		selectedRecords: f,
		selectedLabels: p,
		fetchSelected: o
	}), M = pa(k, A, u), N = l(() => O.map((e) => ({
		label: e.label,
		value: e.value
	})), [O]), P = /* @__PURE__ */ J(B, {
		...da({
			popupMatchSelectWidth: b,
			popupMinWidth: x
		}),
		mode: "multiple",
		value: ma(A, D, []),
		onChange: (e) => c(e ?? []),
		options: N,
		loading: M.loading,
		notFoundContent: fa(M.loading),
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
			children: P
		}), /* @__PURE__ */ J(Ca, {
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
	}) : P;
}
function Da({ source: e, name: t, label: n, reference: r, choices: i, optionLabel: a = "name", optionValue: o = "id", required: s, rules: c, search: l, hideLabel: u, hidden: d, disabled: f, lazy: p = !0, recordSource: m, labelSource: h, fetchSelected: g = !0, referenceForm: _, referencePermissions: v, referenceTitle: y, referenceDefaultValues: b, referenceModalWidth: x, referenceActions: S = !0, popupMatchSelectWidth: C, popupMinWidth: w }) {
	let T = ua(m), E = ua(h ? la(h, t, e) : void 0);
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: s,
		rules: c,
		hideLabel: u,
		hidden: d,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(Ea, {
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
function Oa(e) {
	return e instanceof File ? !0 : typeof e == "string" && e.length > 0;
}
function ka(e) {
	if (e instanceof File) return e.name;
	if (typeof e == "string" && e.length > 0) try {
		return new URL(e, "http://local").pathname.split("/").filter(Boolean).pop() || e;
	} catch {
		return e.split("/").filter(Boolean).pop() || e;
	}
}
//#endregion
//#region src/crud/fields/useUploadPreviewUrl.ts
function Aa(e) {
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
function ja({ value: e, onChange: t, disabled: n, clearable: r, accept: i = "image/*", previewWidth: a = 200 }) {
	let o = u(null), s = Aa(e), c = r && Oa(e);
	return /* @__PURE__ */ Y(V, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			s ? /* @__PURE__ */ J(P, {
				src: s,
				alt: "",
				style: {
					maxWidth: a,
					maxHeight: a,
					objectFit: "contain"
				}
			}) : null,
			/* @__PURE__ */ Y(V, {
				wrap: !0,
				children: [/* @__PURE__ */ J(w, {
					icon: /* @__PURE__ */ J(Te, {}),
					disabled: n,
					onClick: () => o.current?.click(),
					children: "Choose image"
				}), c ? /* @__PURE__ */ J(w, {
					icon: /* @__PURE__ */ J(me, {}),
					disabled: n,
					onClick: () => {
						t(null), o.current && (o.current.value = "");
					},
					children: "Clear"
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
function Ma({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c, previewWidth: l }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(ja, {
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
function Na({ value: e, onChange: t, disabled: n, clearable: r, accept: i }) {
	let a = u(null), o = ka(e), s = typeof e == "string" && e.length > 0 ? e : void 0, c = r && Oa(e);
	return /* @__PURE__ */ Y(V, {
		orientation: "vertical",
		size: "middle",
		style: { width: "100%" },
		children: [
			o ? /* @__PURE__ */ Y(V, { children: [/* @__PURE__ */ J(xe, {}), s ? /* @__PURE__ */ J(G.Link, {
				href: s,
				target: "_blank",
				rel: "noopener noreferrer",
				children: o
			}) : /* @__PURE__ */ J(G.Text, { children: o })] }) : null,
			/* @__PURE__ */ Y(V, {
				wrap: !0,
				children: [/* @__PURE__ */ J(w, {
					icon: /* @__PURE__ */ J(Te, {}),
					disabled: n,
					onClick: () => a.current?.click(),
					children: "Choose file"
				}), c ? /* @__PURE__ */ J(w, {
					icon: /* @__PURE__ */ J(me, {}),
					disabled: n,
					onClick: () => {
						t(null), a.current && (a.current.value = "");
					},
					children: "Clear"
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
function Pa({ source: e, name: t, label: n, required: r, rules: i, hideLabel: a, hidden: o, clearable: s, accept: c }) {
	return /* @__PURE__ */ J($, {
		source: e,
		name: t,
		label: n,
		required: r,
		rules: i,
		hideLabel: a,
		hidden: o,
		children: ({ value: e, onChange: t, disabled: n }) => /* @__PURE__ */ J(Na, {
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
function Fa(e) {
	return e.includes(".") ? e.split(".") : e;
}
//#endregion
//#region src/crud/columns/TextColumn.tsx
function Ia({ source: e, label: t, sortable: n = !0 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Fa(e),
			key: e,
			sorter: n ? !0 : void 0
		})
	}), [
		e,
		t,
		n
	])), null;
}
function La(e, t, n) {
	return typeof n == "function" ? n(e) : n ? Q(e, n) : Q(e, t);
}
//#endregion
//#region src/crud/columns/NumberColumn.tsx
function Ra({ source: e, label: t, sortable: n = !0 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Fa(e),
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
function za({ source: e, label: t, sortable: n = !0 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Fa(e),
			key: e,
			sorter: n ? !0 : void 0,
			render: (e) => e ? "Yes" : "No"
		})
	}), [
		e,
		t,
		n
	])), null;
}
//#endregion
//#region src/crud/columns/DateColumn.tsx
function Ba({ source: e, label: t, sortable: n = !0 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Fa(e),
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
function Va({ record: e, source: t, display: n, reference: r, choices: i, optionLabel: a, optionValue: o }) {
	let { labelForValue: s } = Sa(i, r, a, o), c = Q(e, t);
	if (typeof n == "function") return /* @__PURE__ */ J(q, { children: n(e) });
	if (n && n !== t) {
		let r = La(e, t, n);
		return /* @__PURE__ */ J(q, { children: r == null ? "—" : String(r) });
	}
	return /* @__PURE__ */ J(q, { children: s(c) });
}
function Ha({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", display: o, sortable: s = !0 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: s,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: s ? !0 : void 0,
			render: (s, c) => /* @__PURE__ */ J(Va, {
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
function Ua({ record: e, source: t, reference: n, choices: r, optionLabel: i, optionValue: a }) {
	let { labelsForValues: o } = Sa(r, n, i, a), s = Q(e, t);
	return /* @__PURE__ */ J(q, { children: o(Array.isArray(s) ? s : []) });
}
function Wa({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", sortable: o = !1 }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: o,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: e,
			key: e,
			sorter: o ? !0 : void 0,
			render: (t, o) => /* @__PURE__ */ J(Ua, {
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
function Ga({ source: e, label: t, sortable: n = !1, width: r = 40, height: i = 40, objectFit: a = "cover", borderRadius: o = 4, alt: s = "" }) {
	return Xn(l(() => ({
		key: e,
		source: e,
		label: t,
		sortable: n,
		buildColumn: () => ({
			title: t ?? e,
			dataIndex: Fa(e),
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
function Ka({ source: e, label: t, sortable: n = !1, render: r }) {
	return Xn(l(() => ({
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
function qa({ source: e, label: t }) {
	return ar(l(() => ({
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
function Ja({ source: e, label: t }) {
	return ar(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ J(B, {
			allowClear: !0,
			placeholder: t ?? e,
			value: n,
			onChange: (e) => r(e),
			options: [{
				label: "Yes",
				value: !0
			}, {
				label: "No",
				value: !1
			}],
			style: { minWidth: 100 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/DateFilter.tsx
function Ya({ source: e, label: t }) {
	return ar(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: n, onChange: r }) => /* @__PURE__ */ J(O, {
			allowClear: !0,
			placeholder: t ?? e,
			value: n ? Pe(String(n)) : null,
			onChange: (e) => r(e ? e.format("YYYY-MM-DD") : void 0),
			style: { minWidth: 160 }
		})
	}), [e, t])), null;
}
//#endregion
//#region src/crud/filters/SelectFilter.tsx
function Xa({ source: e, label: t, choices: n, multiple: r }) {
	return ar(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: i, onChange: a }) => /* @__PURE__ */ J(B, {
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
function Za({ source: e, label: t, reference: n, choices: r, optionLabel: i, optionValue: a, multiple: o, search: s, lazy: c = !0, fetchSelected: l = !0, popupMatchSelectWidth: u, popupMinWidth: f, value: p, onChange: m }) {
	let [h, g] = d(), [_, v] = d(!1), { options: y, loading: b, selectedLoading: x } = Sa(r, n, i, a, s ? h : void 0, {
		lazy: c,
		active: _ || !!h,
		selectedValues: p,
		fetchSelected: l
	}), S = pa(b, x), C = p;
	return /* @__PURE__ */ J(B, {
		...da({
			popupMatchSelectWidth: u,
			popupMinWidth: f
		}),
		allowClear: !0,
		mode: o ? "multiple" : void 0,
		placeholder: t ?? e,
		value: ma(x, C, o ? [] : void 0),
		onChange: m,
		options: y.map((e) => ({
			label: e.label,
			value: e.value
		})),
		loading: S.loading,
		disabled: S.disabled,
		notFoundContent: fa(S.loading),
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
function Qa({ source: e, label: t, reference: n, choices: r, optionLabel: i = "name", optionValue: a = "id", multiple: o, search: s, lazy: c = !0, fetchSelected: u = !0, popupMatchSelectWidth: d, popupMinWidth: f }) {
	return ar(l(() => ({
		key: e,
		source: e,
		label: t,
		render: ({ value: l, onChange: p }) => /* @__PURE__ */ J(Za, {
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
function $a(e) {
	return /* @__PURE__ */ J(Qa, {
		...e,
		multiple: !0
	});
}
//#endregion
export { Jt as AdminApp, It as AdminLayout, Hn as AppHub, Un as AppLauncherButton, Xe as AppThemeProvider, Rn as AuthAlternateLink, zn as AuthPageLayout, ct as AuthProvider, za as BooleanColumn, Li as BooleanField, Ja as BooleanFilter, Ka as CustomColumn, Qn as DEFAULT_TEXT_FILTER_DEBOUNCE_MS, Xt as DataProvider, Ba as DateColumn, Ui as DateField, Ya as DateFilter, Wi as DateTimeField, $e as DensitySwitch, nn as EXPECTED_VALIDATION_BODY_HINT, $ as FieldWrapper, Pa as FileField, pi as FilterBar, Ai as FormStep, Mi as FormSteps, Di as FormTab, ki as FormTabs, Lt as Guard, zt as GuestOnly, vi as HiddenSources, Ga as ImageColumn, Ma as ImageField, Si as InlineFormSet, Ci as InlineFormSetStacked, Bn as LoginPage, Ra as NumberColumn, Ii as NumberField, qa as NumberFilter, Xi as PasswordField, pt as PermissionsProvider, Vn as PlaceholderPage, Rt as Protected, Ha as ReferenceColumn, Ta as ReferenceField, Qa as ReferenceFilter, Wa as ReferenceManyColumn, Da as ReferenceManyField, $a as ReferenceManyFilter, Bt as RequirePermission, mi as ResourceForm, Kr as ResourceFormModal, di as ResourceList, Ji as SelectField, Xa as SelectFilter, Fi as TextAreaField, Ia as TextColumn, Pi as TextField, tr as TextFilter, tt as ThemeSwitch, nt as ThemeToolbar, qi as TimeField, jn as applyInMemoryListParams, Z as asStringMessages, jr as buildFormPayload, Mr as buildInlineRowsPayload, Vr as buildResourceFormSubmitBody, Fa as columnDataIndex, en as combineResourceHandlers, qt as createAdminRouter, Mn as createMemoryResourceHandlers, ht as createPermissionsChecker, Nn as createRestResourceHandlers, dt as createSessionStorageAuthAdapter, Gt as deriveAuthPaths, ln as describeNonStandardValidationBody, bt as filterFlatNavItems, Et as filterNavByPermission, vt as filterNavItems, kn as filterRows, _n as finalizeFormErrors, yt as flattenNavLeaves, gn as flattenNestedArrayErrors, fn as getErrorBody, Q as getFormValue, _t as getNavItemLabel, Vt as getRouteAccess, En as getRowById, Nr as hasUploadValues, tn as isAbortError, yi as nestedFieldPath, bn as parseDjangoDRFFormErrors, xn as parseDotNetFormErrors, Sn as parseNodeFormErrors, Ht as partitionAdminRoutes, Br as prepareFormSubmitBody, mn as resolveErrorBody, la as resolveLabelSourcePath, Ar as setFormValue, Fn as toDjangoRestOrdering, zr as toFormData, Ln as toJsonApiSort, In as toODataOrderBy, Hr as useAbortableEffect, lt as useAuth, gt as useCan, Sa as useChoices, Zt as useDataProvider, $r as useListQueryState, mt as usePermissions, hr as useRegisterPayloadField, gr as useRegisterSectionField, si as useResourceListContext, Ze as useThemeMode };
