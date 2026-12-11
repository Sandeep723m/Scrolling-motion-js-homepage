const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f ||
    (m.f = [
      "assets/ErrorPage-BZLsM1k3.js",
      "assets/components-BdJai906.js",
      "assets/rive-DN8nxF7J.js",
      "assets/Button-D3jt3EHI.js",
      "assets/constants-WbGUssu_.js",
      "assets/index-CMQ6Y8fQ.js",
      "assets/index-BYdhAta1.js",
      "assets/index-DlUscFuU.js",
    ]),
) => i.map((i) => d[i]);
var I = Object.defineProperty;
var O = (e, t, s) =>
  t in e ? I(e, t, { enumerable: !0, configurable: !0, writable: !0, value: s }) : (e[t] = s);
var y = (e, t, s) => O(e, typeof t != "symbol" ? t + "" : t, s);
import { _ as h, C as A, e as T, H as N, L as D, M, N as g, O as x, P as w } from "./constants-WbGUssu_.js";
import {
  q as z,
  u as j,
  t as U,
  v as B,
  r as l,
  _ as V,
  w as b,
  j as r,
  x as $,
  y as F,
  z as H,
  M as _,
  L as v,
  S as L,
  a as G,
  O as J,
} from "./components-BdJai906.js";
import { a as W } from "./index-C-MRT9hK.js";
import { u as k, i as K } from "./useLogError-e9m255jy.js";
import "./rive-DN8nxF7J.js";
/**
 * @remix-run/react v2.17.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ let S = "positions";
function P({ getKey: e, ...t }) {
  let { isSpaMode: s } = z(),
    n = j(),
    o = U();
  B({ getKey: e, storageKey: S });
  let a = l.useMemo(() => {
    if (!e) return null;
    let i = e(n, o);
    return i !== n.key ? i : null;
  }, []);
  if (s) return null;
  let c = ((i, f) => {
    if (!window.history.state || !window.history.state.key) {
      let u = Math.random().toString(32).slice(2);
      window.history.replaceState({ key: u }, "");
    }
    try {
      let d = JSON.parse(sessionStorage.getItem(i) || "{}")[f || window.history.state.key];
      typeof d == "number" && window.scrollTo(0, d);
    } catch (u) {
      (console.error(u), sessionStorage.removeItem(i));
    }
  }).toString();
  return l.createElement(
    "script",
    V({}, t, {
      suppressHydrationWarning: !0,
      dangerouslySetInnerHTML: { __html: `(${c})(${b(JSON.stringify(S))}, ${b(JSON.stringify(a))})` },
    }),
  );
}
const E = {};
function q(e, t) {
  const s = E[e];
  if (s) return s;
  const n = new Promise((o, a) => {
    const c = document.createElement("script");
    (t != null && t.module ? (c.type = "module") : (c.type = "text/javascript"),
      (c.src = e),
      (c.onload = () => {
        o(!0);
      }),
      (c.onerror = () => {
        a(!1);
      }),
      (t == null ? void 0 : t.in) === "head" ? document.head.appendChild(c) : document.body.appendChild(c));
    const i = t == null ? void 0 : t.attributes;
    i &&
      Object.keys(i).forEach((f) => {
        c.setAttribute(f, i[f]);
      });
  });
  return ((E[e] = n), n);
}
function Q(e, t) {
  const [s, n] = l.useState("loading");
  return (
    l.useEffect(() => {
      q(e, t)
        .then(() => n("done"))
        .catch(() => n("error"));
    }, [e]),
    s
  );
}
var Y = {
  canTrack: () => !1,
  cart: null,
  customData: {},
  prevCart: null,
  publish: () => {},
  shop: null,
  subscribe: () => {},
  register: () => ({ ready: () => {} }),
  customerPrivacy: null,
  privacyBanner: null,
};
l.createContext(Y);
var R = l.createContext(void 0);
R.Provider;
var m = () => l.useContext(R);
l.forwardRef((e, t) => {
  let { waitForHydration: s, src: n, ...o } = e,
    a = m();
  return s ? (
    <Z src={n} options={o} />
  ) : (
    <script suppressHydrationWarning={!0} {...o} src={n} nonce={a} ref={t} />
  );
});
function Z({ src: e, options: t }) {
  if (!e) throw new Error("`waitForHydration` with the Script component requires a `src` prop");
  return (Q(e, { attributes: t }), null);
}
l.lazy(() => h(() => import("./log-seo-tags-TY72EQWZ-DCHH-_Gl.js"), []));
function X() {
  const e = A((t) => t.setIsShopifyMerchant);
  return (
    l.useEffect(() => {
      async function t() {
        const s = window.location.hostname === "www.shopify.com",
          n = window.location.hostname.includes("brochure"),
          o = s || n,
          a = new URLSearchParams(window.location.search).get("debug_shopify_merchant");
        if (!s && (a === "true" || a === "false")) {
          e(a === "true");
          return;
        }
        if (o)
          try {
            const c = new URL("/services/auth/session", window.location.origin),
              i = await fetch(c.toString(), { credentials: "same-origin" });
            if (i.ok) {
              const f = await i.json();
              e(!!f.isShopifyMerchant);
            }
          } catch {
            return;
          }
      }
      t();
    }, [e]),
    null
  );
}
let ee = class extends l.Component {
  constructor() {
    super(...arguments);
    y(this, "state", { hasError: !1 });
  }
  static getDerivedStateFromError(s) {
    return { hasError: !0, error: s };
  }
  componentDidCatch(s, n) {
    var o, a;
    (a = (o = this.props).onError) == null || a.call(o, s, n);
  }
  render() {
    return this.state.hasError ? (this.props.fallback ?? null) : this.props.children;
  }
};
function re({ children: e, fallback: t, componentName: s, extraMetadata: n }) {
  const { logError: o } = k();
  return r.jsx(ee, {
    fallback: t,
    componentName: s,
    onError: (a, c) => {
      o(a, { componentName: s, componentStack: c.componentStack, ...n });
    },
    children: e,
  });
}
const te = (e) => {
    const { logError: t, isLoggingReady: s } = k();
    l.useEffect(() => {
      const n = (o) => {
        var f, u, d;
        if (
          (!o.error && !o.message && !o.filename) ||
          ((f = o.error) == null ? void 0 : f.name) === "AbortError" ||
          K(o)
        )
          return;
        const a =
            ((u = o.error) == null ? void 0 : u.message) ||
            o.message ||
            (o.error ? String(o.error) : "Unknown error"),
          c = {
            message: a,
            stack: ((d = o.error) == null ? void 0 : d.stack) || "No stack trace available",
            fileName: o.filename,
            lineNumber: o.lineno,
          },
          i = { errorType: "unhandled_error", colno: o.colno };
        if ((e && ((i.bugsnagApiKey = e), (i.appVersion = window.__APP_VERSION__ || "")), !s)) {
          console.error("[Error - Dux not ready]", a, o.error || o);
          return;
        }
        (o.preventDefault(), t(c, i));
      };
      return (
        window.addEventListener("error", n, !0),
        () => {
          window.removeEventListener("error", n, !0);
        }
      );
    }, [t, s, e]);
  },
  se = "/assets/tailwind-G-N6aznT.css",
  C = "/assets/fonts-latin-CzfLCQn_.css",
  oe = "/assets/fonts-japanese-JV3FjU7m.css";
function ne() {
  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: "#000",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div style={{ textAlign: "center", padding: "20px" }}>
        <p
          style={{ color: "rgba(255, 255, 255, 0.6)", fontSize: "14px", marginBottom: "16px", marginTop: 0 }}
        >
          {"Something went wrong"}
        </p>
        <a
          href="/editions/winter2026"
          style={{
            color: "rgba(255, 255, 255, 0.8)",
            fontSize: "14px",
            textDecoration: "underline",
            textUnderlineOffset: "4px",
          }}
        >
          {"Reload page"}
        </a>
      </div>
    </div>
  );
}
const ie = M(() => h(() => import("./ErrorPage-BZLsM1k3.js"), __vite__mapDeps([0, 1, 2, 3, 4])));
typeof window < "u" && (window.__APP_VERSION__ = "16211f572204e0012cef1cd2f048617b5b48355c");
const ae = (e) => ({
    project: "Shopify/editions",
    compliance_zone: e.complianceZone,
    region_code: e.regionCode,
    session_token: e.sessionToken,
  }),
  be = ({ formMethod: e, currentUrl: t, nextUrl: s }) =>
    !!((e && e !== "GET") || t.toString() === s.toString()),
  ce = () =>
    Object.keys(g)
      .filter((e) => e !== "br")
      .map((e) => {
        const { language: t, country: s } = g[e],
          n = t === s ? t.toLowerCase() : `${t.split("_")[0].toLowerCase()}-${s.toUpperCase()}`;
        return e === "default"
          ? { href: `${x}${w}`, hrefLang: "en", rel: "alternate" }
          : { href: `${x}/${e}${w}`, hrefLang: n, rel: "alternate" };
      });
function Se() {
  return [
    { rel: "preload stylesheet", href: se, as: "style" },
    { rel: "preconnect", href: "https://cdn.shopify.com" },
    { rel: "preconnect", href: "https://shop.app" },
    {
      rel: "icon",
      type: "image/png",
      sizes: "16x16",
      href: "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/favicon_16.png?v=1760634627",
    },
    {
      rel: "icon",
      type: "image/png",
      sizes: "32x32",
      href: "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/favicon_32.png?v=1760634627",
    },
    {
      rel: "apple-touch-icon",
      type: "image/png",
      sizes: "180x180",
      href: "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/favicon_256.png?v=1760634627",
    },
    ...ce(),
  ];
}
function le() {
  const e = m(),
    { canonicalUrl: t = "", locale: s, hideUI: n, hideSections: o, releaseStage: a, bugsnagApiKey: c } = G(),
    { key: i } = j(),
    f = l.useRef(i),
    { emitPageView: u } = T();
  (te(c),
    l.useEffect(() => {
      f.current !== i && ((f.current = i), u());
    }, [i]),
    l.useEffect(() => {
      (!(a === "production") || !1) &&
        new URL(window.location.href).searchParams.has("theatre") &&
        Promise.all([
          h(() => import("./index-CMQ6Y8fQ.js").then((p) => p.i), __vite__mapDeps([5, 2, 6])),
          h(() => import("./index-DlUscFuU.js").then((p) => p.i), __vite__mapDeps([7, 2, 6])),
        ])
          .then(([, { default: p }]) => {
            p.initialize();
          })
          .catch(() => {});
    }, [a]));
  const d = s === "jp";
  return (
    <html lang={s} className="">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width,initial-scale=1" />
        {r.jsx(_, {})}
        {r.jsx(v, {})}
        <link rel="canonical" href={t} />
        {d ? (
          <r.Fragment>
            <link rel="preload stylesheet" href={oe} as="style" />
            <link
              rel="preload"
              as="font"
              crossOrigin="anonymous"
              type="font/woff2"
              href="/media/cdn.shopify.com/s/files/1/0951/3130/4218/files/NotoSansJP-Regular-subset.woff2?v=1764102274"
            />
            <link
              rel="preload"
              as="font"
              crossOrigin="anonymous"
              type="font/woff2"
              href="/media/cdn.shopify.com/s/files/1/0951/3130/4218/files/NotoSansJP-Bold-subset.woff2?v=1764102275"
            />
          </r.Fragment>
        ) : (
          <r.Fragment>
            <link rel="preload stylesheet" href={C} as="style" />
            <link
              rel="preload"
              as="font"
              crossOrigin="anonymous"
              type="font/woff2"
              href="/media/cdn.shopify.com/b/shopify-brochure2-assets/3ee238256136fcfdfca35decbd44d0d4.woff2"
            />
            <link
              rel="preload"
              as="font"
              crossOrigin="anonymous"
              type="font/woff2"
              href="/media/cdn.shopify.com/b/shopify-brochure2-assets/49a57a6e59f6a50f0627418abeb58fec.woff2"
            />
            <link
              rel="preload"
              as="font"
              crossOrigin="anonymous"
              type="font/woff2"
              href="/media/cdn.shopify.com/b/shopify-brochure2-assets/389d4f8566b3b9cbe083b682c7fabf06.woff2"
            />
          </r.Fragment>
        )}
      </head>
      <body className="place-items-end" data-hide-ui={n || void 0} data-hide-sections={o || void 0}>
        <J />
        <X />
        <P nonce={e} />
        <L nonce={e} />
      </body>
    </html>
  );
}
function Ee() {
  const e = $("root");
  return r.jsx(re, {
    componentName: "RootApp",
    fallback: r.jsx(ne, {}),
    extraMetadata: {
      bugsnagApiKey: e == null ? void 0 : e.bugsnagApiKey,
      appVersion: "16211f572204e0012cef1cd2f048617b5b48355c",
    },
    children: r.jsx(le, {}),
  });
}
function je() {
  const e = F(),
    t = m();
  let s = 500;
  return (
    H(e) && (s = e.status),
    (
      <html lang="en" className="h-full">
        <head>
          <meta charSet="utf-8" />
          <meta name="viewport" content="width=device-width,initial-scale=1" />
          <title>{"Error loading Winter '26 Edition"}</title>
          {r.jsx(_, {})}
          {r.jsx(v, {})}
          <link rel="stylesheet" href={C} />
        </head>
        <body className="h-full error-page">
          <div tabIndex={-1} role="main" id="main" className="h-full">
            <l.Suspense fallback={null}>{r.jsx(ie, { error: { status: s } })}</l.Suspense>
          </div>
          <P nonce={t} />
          <L nonce={t} />
        </body>
      </html>
    )
  );
}
export { je as ErrorBoundary, Ee as default, Se as links, be as shouldRevalidate };
