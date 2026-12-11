import { r as p, u as Ae, j as n, B as J, A as Y, F as De, C as Me } from "./components-BdJai906.js";
import { c as S, E as M, t as B, a as he } from "./Button-D3jt3EHI.js";
import { Q as me, c as O, R as $e, O as ee, S as Be, T as _e } from "./constants-WbGUssu_.js";
import {
  I as Q,
  k as _,
  l as W,
  m as H,
  n as Oe,
  p as Qe,
  q as Ue,
  u as fe,
  r as Ke,
  t as ce,
} from "./(_locale).editions.winter2026-C_eZTJ-J.js";
import "./rive-DN8nxF7J.js";
import "./meta-CwiYJk4F.js";
var P = ((e) => (
  (e.allEditions = "allEditions"),
  (e.spring2026 = "spring2026"),
  (e.winter2026 = "winter2026"),
  (e.summer2025 = "summer2025"),
  (e.winter2025 = "winter2025"),
  (e.summer2024 = "summer2024"),
  (e.winter2024 = "winter2024"),
  (e.summer2023 = "summer2023"),
  (e.winter2023 = "winter2023"),
  (e.summer2022 = "summer2022"),
  e
))(P || {});
const Ve = new Set(Object.values(P));
function ge(e) {
  return Ve.has(String(e));
}
function Fe(e) {
  return e in me;
}
function ze(e) {
  if (Fe(e)) return me[e];
}
const qe = /^(spring|summer|fall|winter)(\d{4})$/;
function pe(e) {
  const s = e.match(qe);
  if (!s) return;
  const [, t = "", r = ""] = s;
  return `${t.charAt(0).toUpperCase()}${t.slice(1)} ’${r.slice(-2)}`;
}
const Ge = {
    heading: "Shopify Editions",
    subheading: "Summer ’24",
    navButtonGroups: { allEditions: "All Editions", freeTrial: "Start for free" },
  },
  Ye = { navigationData: { heading: "All Editions" } },
  We = { button: "Clear" },
  Ze = { button: "Dismiss" },
  He = { label: "Loading" },
  Xe = {
    label: "Search suggestions",
    suggestions: "Suggestions",
    results: "Results",
    searchFor: "Search for",
  },
  Je = { button: "Search" },
  et = { button: "Show more" },
  tt = {
    checkSpelling: "Check the spelling or use a different word or phrase.",
    label: "Search results",
    noResults: "No results found for",
    results: "results",
    resultsFound: "results found",
  },
  st = { label: "Skip to main content" },
  nt = { button: "Search" },
  rt = {
    nav: Ge,
    allEditions: Ye,
    clearButton: We,
    dismissOverlay: Ze,
    loadingSpinner: He,
    predictiveSearchResults: Xe,
    search: Je,
    searchList: et,
    searchResults: tt,
    skipLink: st,
    submitButton: nt,
  },
  D = p.createContext(rt);
function be(e, s, t, r) {
  const a = Ae(),
    { hash: c } = a,
    u = p.useRef(c),
    h = p.useRef(!1);
  (p.useEffect(() => {
    !c || u.current === c || ((u.current = c), s && t());
  }, [t, c, s]),
    p.useEffect(() => {
      if (!s) return;
      function d(f) {
        if (!f.target.closest(e)) {
          if (r) {
            const x = r(f);
            t(x);
            return;
          }
          t();
        }
      }
      function o(f) {
        f.key === "Escape" &&
          !h.current &&
          (f.preventDefault(),
          f.stopPropagation(),
          (h.current = !0),
          t(),
          setTimeout(() => {
            h.current = !1;
          }, 100));
      }
      return (
        document.addEventListener("click", d),
        document.addEventListener("keydown", o, !0),
        () => {
          (document.removeEventListener("click", d), document.removeEventListener("keydown", o, !0));
        }
      );
    }, [s, t, e, r]));
}
function xe({ isMenuOpen: e, isOpen: s, onClick: t }) {
  var a;
  const r = p.useContext(D);
  return (
    <button
      className={S(
        "fixed size-screen inset-0 bg-g7 global-lg:hidden transition-opacity duration-300 z-10 focus-ring",
        s && e ? "block opacity-50 pointer-events-auto" : "hidden opacity-0 pointer-events-none",
      )}
      onClick={t}
      aria-hidden={!s}
    >
      <span className="sr-only">
        {((a = r == null ? void 0 : r.dismissOverlay) == null ? void 0 : a.button) || "Dismiss"}
      </span>
    </button>
  );
}
const K = O((e) => ({ loading: !1, setLoading: (s) => e((t) => (s === t.loading ? t : { loading: s })) }));
var A = ((e) => (
  (e[(e.CLOSED = 0)] = "CLOSED"),
  (e[(e.EMPTY = 1)] = "EMPTY"),
  (e[(e.PREDICTIVE = 2)] = "PREDICTIVE"),
  (e[(e.RESULTS = 3)] = "RESULTS"),
  e
))(A || {});
function q(e) {
  return {
    isClosed: e === A.CLOSED,
    isEmpty: e === A.EMPTY,
    isPredictive: e === A.PREDICTIVE,
    isResults: e === A.RESULTS,
  };
}
const E = O((e) => ({
    isClosed: !0,
    isEmpty: !1,
    isPredictive: !1,
    isResults: !1,
    isEnterKeyPressed: !1,
    clearSearch: () => e({ ...q(A.EMPTY) }),
    closeSearch: () => e({ ...q(A.CLOSED) }),
    openSearch: () => e({ ...q(A.EMPTY) }),
    showPredictiveResults: () => e({ ...q(A.PREDICTIVE) }),
    showResults: () => e({ ...q(A.RESULTS) }),
    setIsEnterKeyPressed: (s) => e({ isEnterKeyPressed: s }),
  })),
  L = O((e) => ({
    searchTerm: "",
    isSearchTermEmpty: !0,
    currentEdition: null,
    clearSearchTerm: () => e((s) => (s.searchTerm === "" ? s : { searchTerm: "", isSearchTermEmpty: !0 })),
    setSearchTerm: (s) => e((t) => (t.searchTerm === s ? t : { searchTerm: s, isSearchTermEmpty: s === "" })),
    setCurrentEdition: (s) => e((t) => (t.currentEdition === s ? t : { currentEdition: s })),
  }));
function at(e, s, t) {
  const r = t.replace(/^\/+|\/+$/g, "");
  return `/${e}${r}/${s}`;
}
function ve(e, s) {
  const t = `${e}editions/${s}`;
  return `${$e}/${t}`;
}
function le(e, s, t) {
  return t ? at(e, s, t) : ve(e, s);
}
const U = O((e) => ({
    predictiveSearchQueryPath: "",
    searchQueryPath: "",
    publicSearchQueryPath: "",
    hasLocalSearchPath: !1,
    searchResultEditionKeys: [],
    generateBaseSearchUrl: (s, t, r = !0, a = []) => {
      if (typeof window > "u") return;
      const c = s && s !== "en" ? `${s}/` : "",
        u = "/local-search",
        h = "/local-predictive-search",
        d = "/local-search";
      e(() => ({
        searchQueryPath: u,
        predictiveSearchQueryPath: h,
        publicSearchQueryPath: d,
        hasLocalSearchPath: !!t,
        searchResultEditionKeys: a,
      }));
    },
  })),
  ie = { products: [], queries: [] },
  ye = O((e) => ({
    predictiveSearch: ie,
    clearPredictiveSearch: () =>
      e((s) =>
        s.predictiveSearch.products.length === 0 && s.predictiveSearch.queries.length === 0
          ? s
          : { predictiveSearch: ie },
      ),
    updatePredictiveSearch: async () => {
      const s = U.getState().predictiveSearchQueryPath,
        t = L.getState().searchTerm,
        r = L.getState().currentEdition,
        a = E.getState().showPredictiveResults,
        c = E.getState().isEnterKeyPressed,
        u = E.getState().setIsEnterKeyPressed;
      try {
        const d = await (
            await fetch(s, {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
              body: `q=${t}&currentEdition=${r}`,
              credentials: "include",
            })
          ).json(),
          { predictiveSearch: o } = d;
        if (c) {
          u(!1);
          return;
        }
        e((f) => (f.predictiveSearch === o ? f : { predictiveSearch: o }));
      } catch (h) {
        console.error("Error fetching predictive search results:", h);
      }
      a();
    },
  }));
function ot(e, s = {}) {
  const { allowedEditionKeys: t = [], unreleasedEditions: r = [] } = s,
    a = {},
    c = new Set([...t, ...r]);
  return (
    e.forEach((u) => {
      !u ||
        typeof u != "object" ||
        Array.isArray(u) ||
        Object.keys(u).forEach((h) => {
          var f;
          if (!ge(h) && !c.has(h)) return;
          const d = h,
            o = u[d];
          if (!(!o || !Array.isArray(o) || o.length === 0))
            if (!a[d]) a[d] = [...o];
            else {
              Array.isArray(a[d]) || (a[d] = []);
              const g = new Set((f = a[d]) == null ? void 0 : f.map((m) => m.handle)),
                x = o.filter((m) => !g.has(m.handle));
              a[d] = [...(a[d] || []), ...x];
            }
        });
    }),
    a
  );
}
const ue = {};
function de(e) {
  return Object.keys(e).every((s) => {
    var r;
    const t = s;
    return !e[t] || ((r = e[t]) == null ? void 0 : r.length) === 0;
  });
}
const I = O((e) => ({
    hasSearchResults: !1,
    searchInputValue: "",
    searchResults: ue,
    submitButton: null,
    clearSearchResults: () =>
      e((s) => (de(s.searchResults) ? s : { hasSearchResults: !1, searchResults: ue })),
    updateInputValue: () => {
      const s = L.getState().searchTerm;
      e((t) => (t.searchInputValue === s ? t : { searchInputValue: s }));
    },
    clearInputValue: () => {
      e((s) => (s.searchInputValue === "" ? s : { searchInputValue: "" }));
    },
    getSearchResults: async () => {
      const s = E.getState().isClosed,
        t = K.getState().loading,
        r = L.getState().searchTerm,
        a = U.getState().searchQueryPath,
        c = U.getState().publicSearchQueryPath,
        u = U.getState().hasLocalSearchPath,
        h = U.getState().searchResultEditionKeys,
        d = L.getState().currentEdition,
        o = E.getState().clearSearch,
        f = L.getState().clearSearchTerm,
        g = K.getState().setLoading,
        x = E.getState().showResults,
        m = I.getState().clearInputValue;
      if (!(t || (s && !r))) {
        if (!r) {
          (o(), f(), m());
          return;
        }
        try {
          g(!0);
          const l = {
              method: "POST",
              headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
              body: `q=${r}&currentEdition=${d}`,
              credentials: "include",
            },
            b = async (j) => {
              try {
                return (await (await fetch(j, l)).json()).search;
              } catch (v) {
                return (console.error(`Error fetching from ${j}:`, v), null);
              }
            };
          let w = null,
            N = null;
          u && c ? ([w, N] = await Promise.all([b(a), b(c)])) : (w = await b(a));
          const R = ot(
            [w, N].filter((j) => !!j),
            { allowedEditionKeys: h, unreleasedEditions: d ? [d] : [] },
          );
          (e((j) => {
            const v = !de(R);
            return j.hasSearchResults === v ? j : { hasSearchResults: v };
          }),
            e(() => ({ searchResults: R })));
        } catch (l) {
          console.error("Error fetching search results:", l);
        }
        (x(), g(!1));
      }
    },
  })),
  T = O((e) => ({
    activeResult: null,
    resultsLength: 0,
    clearActiveResult: () => e((s) => (s.activeResult === null ? s : { activeResult: null })),
    setActiveResult: (s) => e((t) => (t.activeResult === s ? t : { activeResult: s })),
    setResultsLength: (s) => {
      e((t) => (t.resultsLength === s ? t : { resultsLength: s }));
    },
  }));
function Se() {
  const [e, s] = J();
  return p.useCallback(() => {
    e.has("q") && (e.delete("q"), s(e, { preventScrollReset: !0 }));
  }, [s, e]);
}
function re() {
  const e = E((o) => o.isClosed),
    s = T((o) => o.clearActiveResult),
    t = I((o) => o.clearInputValue),
    r = Se(),
    a = I((o) => o.clearSearchResults),
    c = L((o) => o.clearSearchTerm),
    u = E((o) => o.closeSearch),
    h = K((o) => o.setLoading);
  return p.useCallback(
    (o = !0) => {
      e || (s(), t(), c(), a(), h(!1), u(), o && r());
    },
    [s, t, r, a, c, u, e, h],
  );
}
function we(e) {
  return e.match(/^\/(?:([^/]+)\/)?editions(?:\/(?:search|predictive-search))?\/?$/);
}
function ct({ href: e, pathname: s, vendor: t }) {
  var c;
  if (e.startsWith("http")) return e;
  const r = ((c = e.match(/#.+$/)) == null ? void 0 : c[0]) || "",
    a = we(s);
  if (t && a && e.startsWith("#")) {
    const u = a[1] ? `${a[1]}/` : "";
    return `${ee}/${u}editions/${t}${r}`;
  }
  return r || "#";
}
function lt({ result: e, index: s, onResultClick: t }) {
  var m, l;
  const r = p.useRef(null),
    a = T((b) => s === b.activeResult),
    c = T((b) => b.setActiveResult),
    u = re(),
    h = typeof window > "u" ? "" : window.location.pathname,
    d = (m = e == null ? void 0 : e.href) == null ? void 0 : m.split("#")[1],
    o = !!we(h),
    f = (l = h.match(/\/editions\/([^/]+)/)) == null ? void 0 : l[1];
  p.useEffect(() => {
    !a || !r.current || r.current.focus();
  }, [a]);
  const g = o || f !== e.vendor || !e.isCurrent,
    x = {
      id: `result-${s}`,
      className: "focus-ring underline mb-3 hover:no-underline focus:no-underline",
      target: g ? "_blank" : "_self",
      rel: g ? "noopener noreferrer" : "",
      "data-component-name": "cta-link",
      "data-component-extra-handle": d,
      onClick: () => {
        (t == null || t(), u());
      },
      onFocus: () => !a && c(s),
    };
  return (
    <li className="max-w-full truncate p-1" role="option" aria-selected={a} id={`search-item-${s}`}>
      {e.href ? (
        <Y to={ct({ href: e.href, pathname: h, vendor: e.vendor })} {...x} ref={r}>
          {e.title}
        </Y>
      ) : e.onClick ? (
        <button
          type="submit"
          id={`result-${s}`}
          onClick={e.onClick}
          data-component-name="suggestion"
          className="max-w-full truncate no-underline hover:underline focus:no-underline focus-ring"
          ref={r}
          onFocus={() => !a && c(s)}
        >
          {e.title}
        </button>
      ) : (
        e.title
      )}
    </li>
  );
}
function X({
  className: e,
  dataComponentName: s,
  error: t,
  id: r,
  icon: a,
  indexOffset: c = 0,
  max: u,
  onExpand: h,
  title: d,
  results: o,
  onResultClick: f,
}) {
  var m;
  const g = p.useContext(D),
    x = o && u ? (o == null ? void 0 : o.slice(0, u)) : o;
  return (
    <section className={B("text-g7 pt-20 px-16 mb-10 last-of-type:mb-30", e)} data-section-name={s}>
      <p className="text-label-3-uc pb-10 border-b border-g3 mb-10 flex items-center gap-10" id={r}>
        {a && <img data-nosnippet={!0} src={a} alt="" className="w-18" />}
        {d}
      </p>
      {o && (
        <ul className="text-label-2 flex flex-col gap-6 is-inside-search" role="presentation">
          {x &&
            x.length > 0 &&
            x.map((l, b) => {
              const w = l.id || l.title + b;
              return n.jsx(lt, { onResultClick: f, index: b + c, result: l }, w);
            })}
        </ul>
      )}
      {t && (
        <p aria-live="polite" className="text-label-2 text-g7 mt-12" role="alert">
          {t}
        </p>
      )}
      {u && h && o && o.length > u && (
        <M
          as="button"
          onClick={h}
          className="is-inside-search text-label-3 mt-12 px-12 py-10 rounded-full bg-g7 text-g1"
        >
          {((m = g == null ? void 0 : g.searchList) == null ? void 0 : m.button) || "Show more"}
        </M>
      )}
    </section>
  );
}
function Ee({ ariaLabel: e, children: s, className: t, dataComponentName: r, id: a }) {
  const c = T((m) => m.activeResult),
    u = E((m) => m.isPredictive),
    h = E((m) => m.isResults),
    d = T((m) => m.resultsLength),
    o = L((m) => m.searchTerm),
    f = T((m) => m.clearActiveResult),
    g = T((m) => m.setActiveResult);
  p.useEffect(() => {
    f();
  }, [f, o, u, h]);
  const x = p.useCallback(
    (m) => {
      if (d === 0) return;
      const l = m === "down";
      if (!l && c === null) return;
      g(
        (() => {
          if (c === null) return 0;
          const w = l ? c + 1 : c - 1;
          return w < 0 ? d - 1 : w % d;
        })(),
      );
    },
    [c, d, g],
  );
  return (
    p.useEffect(() => {
      const m = (b) => {
          switch (b.code) {
            case "ArrowUp":
              (b.stopPropagation(), b.preventDefault(), x("up"));
              break;
            case "ArrowDown":
              (b.stopPropagation(), b.preventDefault(), x("down"));
              break;
            case "Enter":
              (b.stopPropagation(), b.preventDefault());
              break;
          }
        },
        l = (b) => {
          switch (b.code) {
            case "ArrowUp":
              (b.stopPropagation(), b.preventDefault());
              break;
            case "ArrowDown":
              (b.stopPropagation(), b.preventDefault());
              break;
          }
        };
      return (
        document.addEventListener("keyup", m),
        document.addEventListener("keydown", l),
        () => {
          (document.removeEventListener("keyup", m), document.removeEventListener("keydown", l));
        }
      );
    }, [x]),
    (
      <div
        id={a}
        aria-label={e}
        className={B(
          "w-full bg-g1 overflow-auto no-scrollbar global-lg:shadow-search-results",
          "max-[939px]:max-h-[calc(100dvh-13.125rem)] pb-20",
          "search-results-container global-lg:rounded-[4px] global-lg:mt-2 global-lg:pb-0",
          t,
        )}
        data-section-name={r}
        role="listbox"
      >
        {s}
      </div>
    )
  );
}
function it({ dataComponentName: e, onResultClick: s }) {
  var k;
  const t = p.useRef(null),
    r = E((i) => i.isPredictive),
    a = K((i) => i.loading),
    c = ye((i) => i.predictiveSearch),
    u = L((i) => i.searchTerm),
    h = T((i) => i.activeResult),
    d = T((i) => i.clearActiveResult),
    o = T((i) => i.setActiveResult),
    f = L((i) => i.setSearchTerm),
    g = T((i) => i.setResultsLength),
    x = I((i) => i.updateInputValue),
    { queries: m, products: l } = c,
    b = m.length > 0,
    w = l.length > 0,
    N = b || w,
    R = m.length + l.length,
    j = T((i) => R === i.activeResult);
  p.useEffect(() => {
    !j || !t.current || t.current.focus();
  }, [j]);
  function v() {
    j || o(R);
  }
  (p.useEffect(() => {
    if (r)
      return () => {
        d();
      };
  }, [d, r]),
    p.useEffect(() => {
      r && g(N ? R + 1 : 0);
    }, [N, r, R, g]));
  const y = ((k = p.useContext(D)) == null ? void 0 : k.predictiveSearchResults) || {};
  return r ? (
    <Ee
      ariaLabel={(y == null ? void 0 : y.label) || "Search suggestions"}
      id="predictive-search-results-container"
      dataComponentName={e}
      className={S(b && w && "global-lg:grid global-lg:grid-cols-5 global-lg:gap-x-15")}
    >
      {a ? null : (
        <n.Fragment>
          {m.length > 0 && (
            <X
              onResultClick={s}
              className={S("global-lg:col-span-2", w ?? "global-lg:pr-0")}
              id="predictive-search-suggestions"
              title={(y == null ? void 0 : y.suggestions) || "suggestions"}
              dataComponentName="suggestions"
              results={m.map((i) => ({
                ...i,
                onClick: () => {
                  (f(i.title), x());
                },
              }))}
            />
          )}
          {l.length > 0 && (
            <X
              onResultClick={s}
              id="predictive-search-results"
              indexOffset={m.length}
              className={S("global-lg:col-span-3", b ?? "global-lg:pl-0")}
              title={(y == null ? void 0 : y.results) || "Results"}
              dataComponentName="results"
              results={l}
            />
          )}
          <button
            type="submit"
            role="option"
            aria-selected={h === R}
            ref={t}
            onFocus={v}
            id={`search-result-${R}`}
            onClick={(i) => {
              (i.stopPropagation(), d(), x());
            }}
            className={S(
              "is-inside-search",
              "focus-ring w-full col-span-5 flex justify-between items-center text-g7 no-underline hover:underline px-16 py-10",
              "file:global-lg:rounded-[4px]",
              N && "border-t border-g3",
            )}
          >
            <div className="block truncate text-label-3-uc">
              {(y == null ? void 0 : y.searchFor) || "Search for"}
              {" “"}
              {u}
              {"”"}
            </div>
            <div>
              <Q name="arrowRight16" theme={_.Black} />
            </div>
          </button>
        </n.Fragment>
      )}
    </Ee>
  ) : null;
}
function ut() {
  var f;
  const e = p.useContext(D),
    s = E((g) => g.isClosed),
    t = E((g) => g.isEmpty),
    r = K((g) => g.loading),
    a = I((g) => g.clearInputValue),
    c = E((g) => g.clearSearch),
    u = L((g) => g.clearSearchTerm),
    h = Se(),
    d = s || t || r,
    o = () => {
      (h(), a(), c(), u());
    };
  return (
    <M
      type="reset"
      as="button"
      className={S("text-label-4-uc h-24 px-8 bg-g3 text-g6 transition-opacity rounded-sm", d && "opacity-0")}
      disabled={d}
      onClick={o}
    >
      {((f = e == null ? void 0 : e.clearButton) == null ? void 0 : f.button) || "Clear"}
    </M>
  );
}
function dt({ className: e, height: s = 24, width: t = 24 }) {
  var a;
  const r = p.useContext(D);
  return (
    <div className={B(S("size-32 mx-8 inline-flex items-center justify-center", e))}>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width={t}
        height={s}
        viewBox="0 0 24 24"
        fill="none"
        className="aspect-square text-g7"
      >
        <path
          d="M18.1824 17.0771C16.8635 18.6832 14.9714 19.713 12.9065 19.9485C10.8417 20.184 8.76626 19.6067 7.11956 18.3389C5.47286 17.071 4.38416 15.2122 4.08393 13.1558C3.78369 11.0993 4.29548 9.00679 5.51096 7.32108C6.72644 5.63537 8.5502 4.48882 10.5962 4.12413C12.6421 3.75945 14.7497 4.20526 16.4728 5.36719C18.1958 6.52912 19.3991 8.31597 19.8279 10.3495C20.2567 12.383 19.8773 14.5035 18.77 16.2622"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray={45}
          strokeDashoffset={130}
          className="search-loader animate-search-loading-spinner origin-center"
        />
      </svg>
      <span className="sr-only">
        {((a = r == null ? void 0 : r.loadingSpinner) == null ? void 0 : a.label) || "Loading"}
      </span>
    </div>
  );
}
function ht() {
  var u;
  const e = L((h) => h.isSearchTermEmpty),
    s = K((h) => h.loading),
    t = e || s,
    r = p.useContext(D),
    a = t ? _.G4 : _.Black,
    c = W("Search", H.Small);
  return s ? (
    n.jsx(dt, {})
  ) : (
    <M
      type="submit"
      as="button"
      className="is-inside-search size-32 mx-8 inline-flex items-center justify-center rounded-lg"
      aria-label="Search"
      disabled={t}
    >
      {c && <Q name={c} theme={a} />}
      <span className="sr-only">
        {((u = r == null ? void 0 : r.submitButton) == null ? void 0 : u.button) || "Search"}
      </span>
    </M>
  );
}
function mt() {
  const e = p.useRef(null),
    s = p.useRef(void 0),
    t = T((l) => l.activeResult),
    r = E((l) => l.isClosed),
    a = E((l) => l.isEmpty),
    c = E((l) => l.isResults),
    u = E((l) => l.setIsEnterKeyPressed),
    h = E((l) => l.clearSearch),
    d = L((l) => l.searchTerm),
    o = I((l) => l.searchInputValue),
    f = L((l) => l.setSearchTerm),
    g = ye((l) => l.updatePredictiveSearch);
  p.useEffect(() => {
    if (!e.current) return;
    const l = e.current;
    (r || (l.removeAttribute("inert"), l.focus()),
      r && !l.hasAttribute("inert") && (l.blur(), l.setAttribute("inert", "")));
  }, [r]);
  const x = async (l) => {
    const b = l.target.value.trim();
    if (!(d.trim() !== b && b.length > 0)) {
      b.length === 0 && h();
      return;
    }
    g();
  };
  (p.useEffect(() => {
    if (!e.current || !a) return;
    const l = e.current;
    ((l.value = ""), l.focus());
  }, [a]),
    p.useEffect(() => {
      if (!e.current || r) return;
      const l = e.current;
      ((l.value = o), l.focus());
    }, [r, o]),
    p.useEffect(() => {
      if (!e.current || !c) return;
      const l = e.current;
      l.value !== d && (l.value = d);
    }, [d, c]));
  const m = (l) => {
    l.target.setSelectionRange(0, l.target.value.length);
  };
  return (
    <input
      id="search"
      className={S(
        "size-full px-16 focus:ring-0 active:ring-f1 border-none bg-transparent text-g7 text-label-2 focus-visible:outline-none",
      )}
      aria-label="Search"
      type="search"
      name="q"
      role="combobox"
      aria-activedescendant={t ? `search-item-${t}` : ""}
      aria-autocomplete="list"
      aria-haspopup="listbox"
      aria-controls={c ? "search-results-container" : "predictive-search-results-container"}
      aria-owns={c ? "search-results-container" : "predictive-search-results-container"}
      aria-expanded={!r}
      ref={e}
      onKeyDown={(l) => {
        (u(l.key === "Enter"), clearTimeout(s.current));
      }}
      onChange={(l) => {
        (f(l.target.value.trim()),
          (s.current = setTimeout(() => {
            x(l);
          }, 300)));
      }}
      onFocus={m}
    />
  );
}
function ft() {
  return (
    <div
      className={S(
        "is-inside-search",
        "bg-g2 flex items-center",
        "rounded-[4px] h-52 mx-16",
        "global-lg:h-46 global-lg:m-0",
      )}
    >
      {n.jsx(mt, {})}
      <span className="pointer-events-auto inline-flex items-center pl-16">
        {n.jsx(ut, {})}
        <div className="h-28 w-1 bg-g3 ml-16" />
        {n.jsx(ht, {})}
      </span>
    </div>
  );
}
function gt({ theme: e, children: s }) {
  const t = !!Oe("(max-width: 939px)"),
    r = p.useRef(null),
    a = p.useRef(!1),
    c = E((f) => f.isClosed),
    u = E((f) => f.openSearch);
  function h() {
    c && u();
  }
  (p.useEffect(() => {
    var f;
    !a.current || !c || (f = r.current) == null || f.focus();
  }, [c]),
    p.useEffect(() => {
      a.current === !0 || c || (a.current = !0);
    }, [c]));
  const d = t ? H.Large : H.Small,
    o = W("Search", d);
  return (
    <M
      data-component-name="open"
      as="button"
      onClick={h}
      ref={r}
      className={S(
        t
          ? "mobileNavItem text-label-menu border-inherit"
          : "navButton text-label-1 [&>.icon]:transition-colors [&>.icon]:duration-300!",
      )}
      disabled={!c}
      tabIndex={c ? 0 : -1}
    >
      {s}
      {o && <Q name={o} theme={e} />}
    </M>
  );
}
function pt({ children: e }) {
  const s = E((u) => u.isClosed),
    t = L((u) => u.searchTerm),
    r = I((u) => u.getSearchResults),
    [, a] = J(),
    c = (u) => {
      (u.preventDefault(), r(), a({ q: t }));
    };
  return (
    <De
      navigate={!1}
      method="get"
      className={S(
        "absolute w-full left-0 z-10",
        "bottom-0 h-[calc(100dvh-10rem)]",
        "global-lg:bottom-auto global-lg:h-auto global-lg:-top-6 global-lg:rounded-[4px]",
        s && "pointer-events-none",
        t.length === 0 && "overflow-clip",
      )}
      onSubmit={c}
    >
      <div
        className={S(
          "inner w-full",
          "transition-transform duration-200 ease-out",
          "rounded-t-xl bg-g1 h-full pt-16",
          "global-lg:rounded-none global-lg:h-auto global-lg:bg-transparent global-lg:p-0",
          s
            ? "translate-y-full global-lg:translate-y-0 global-lg:-translate-x-[101%] pointer-events-none"
            : "translate-x-0 pointer-events-auto",
        )}
      >
        {e}
      </div>
    </De>
  );
}
function je(e) {
  switch (e) {
    case P.spring2026:
      return "https://cdn.shopify.com/s/files/1/0647/5176/3550/files/fav-180.png?v=1780498479";
    case P.summer2022:
      return "https://cdn.shopify.com/s/files/1/0842/2601/5254/files/Editions_Summer_22.svg?v=1716836623";
    case P.winter2023:
      return "https://cdn.shopify.com/s/files/1/0842/2601/5254/files/Editions_Winter_23.svg?v=1716836623";
    case P.summer2023:
      return "https://cdn.shopify.com/s/files/1/0842/2601/5254/files/Editions_Summer_23.svg?v=1716836623";
    case P.winter2024:
      return "https://cdn.shopify.com/s/files/1/0842/2601/5254/files/Editions_Winter_24.svg?v=1716836623";
    case P.summer2024:
      return "https://cdn.shopify.com/s/files/1/0842/2601/5254/files/Editions_Summer_24.svg?v=1716836623";
    case P.winter2025:
      return "https://cdn.shopify.com/s/files/1/0702/3204/7829/files/Editions-Winter-25-compressed.svg?v=1733331674";
    case P.summer2025:
      return "https://cdn.shopify.com/s/files/1/0921/8919/6588/files/Summer2025.svg?v=1760667315";
    case P.winter2026:
      return "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/favicon_256.png?v=1760634627";
    default:
      return "";
  }
}
function bt(e, s) {
  const t = s == null ? void 0 : s[e];
  return t || (ge(e) ? je(P[e]) : void 0);
}
function xt(e, s) {
  const t = s == null ? void 0 : s[e];
  if (t) return t;
  const r = pe(e);
  return r ? `${r} results` : e;
}
function vt({ dataComponentName: e, onResultClick: s }) {
  var b, w, N, R, j;
  const t = p.useContext(D),
    r = 10,
    [a, c] = p.useState([]),
    u = I((v) => v.hasSearchResults),
    h = E((v) => v.isResults),
    d = I((v) => v.searchResults),
    o = L((v) => v.searchTerm),
    f = T((v) => v.resultsLength),
    g = T((v) => v.setResultsLength),
    x = p.useCallback((v) => a.includes(v), [a]),
    m = p.useCallback(
      (v) => {
        const y = d[v];
        if (!y) return 0;
        const k = x(v),
          i = y.length;
        return i <= r || k ? i : r;
      },
      [x, d],
    );
  let l = 0;
  return (
    p.useEffect(() => {
      if (!h) return;
      const v = Object.keys(d).reduce((y, k) => y + m(k), 0);
      g(v);
    }, [a, m, h, d, g]),
    p.useEffect(() => {
      c([]);
    }, [o]),
    h ? (
      <Ee
        ariaLabel={
          ((b = t == null ? void 0 : t.searchResults) == null ? void 0 : b.label) || "Search results"
        }
        id="search-results-container"
        dataComponentName={e}
      >
        {u && (
          <span
            aria-live="polite"
            className="sr-only"
            role="alert"
          >{`${f} ${((w = t == null ? void 0 : t.searchResults) == null ? void 0 : w.resultsFound) || "results found"}`}</span>
        )}
        {u ? (
          [...new Set([...Object.keys(d), ...Be])].map((v) => {
            var V, F;
            const y = v,
              k = d[y];
            if (!k || k.length === 0) return null;
            const i = x(y),
              C = m(y);
            return (
              (l = l + C),
              (
                <X
                  onResultClick={s}
                  id={`${v}-results`}
                  icon={bt(
                    String(v),
                    (V = t == null ? void 0 : t.searchResults) == null ? void 0 : V.logoUrls,
                  )}
                  title={xt(
                    String(v),
                    (F = t == null ? void 0 : t.searchResults) == null ? void 0 : F.resultsLabels,
                  )}
                  results={k}
                  max={i ? void 0 : r}
                  indexOffset={l - C}
                  onExpand={i ? void 0 : () => c([...a, String(v)])}
                  key={`${v}-results`}
                />
              )
            );
          })
        ) : (
          <X
            title={((N = t == null ? void 0 : t.searchResults) == null ? void 0 : N.results) || "results"}
            id="no-results"
            error={`
          ${((R = t == null ? void 0 : t.searchResults) == null ? void 0 : R.noResults) || "No results found for"}
          “${o}”.
          ${((j = t == null ? void 0 : t.searchResults) == null ? void 0 : j.checkSpelling) || "Check the spelling or use a different word or phrase."}
          `}
          />
        )}
      </Ee>
    ) : null
  );
}
function yt({
  className: e,
  currentEdition: s,
  isMobileNavOpen: t,
  locale: r,
  onResultClick: a,
  searchQuery: c,
  theme: u,
  localSearchPath: h,
  includePublicSearch: d,
  searchResultEditionKeys: o,
}) {
  var k;
  const f = p.useContext(D),
    g = E((i) => !i.isClosed),
    x = U((i) => i.generateBaseSearchUrl),
    m = I((i) => i.getSearchResults),
    l = E((i) => i.clearSearch),
    b = re(),
    w = L((i) => i.setSearchTerm),
    N = L((i) => i.setCurrentEdition),
    R = I((i) => i.updateInputValue),
    [j] = J();
  p.useEffect(() => {
    (x(r, h, d, o), N(s));
  }, [s, x, r, h, d, o, N]);
  function v(i) {
    const C = i.target;
    return C.tagName !== "a" && !C.closest("a");
  }
  (be(".is-inside-search", g, b, v),
    p.useEffect(() => {
      const i = j.get("q");
      (w(i || ""), R(), m());
    }, [m, c, w, R, j]));
  const y = p.useCallback(
    (i) => {
      (window.navigator.userAgent.includes("Mac") ? i.metaKey : i.ctrlKey) && i.code === "KeyK" && l();
    },
    [l],
  );
  return (
    p.useEffect(() => {
      if (!g && document.body)
        return (
          document.body.addEventListener("keydown", y),
          () => {
            document.body && document.body.removeEventListener("keydown", y);
          }
        );
    }, [y, g]),
    (
      <n.Fragment>
        {n.jsx(xe, { isMenuOpen: t, isOpen: g, onClick: b })}
        <div
          className={S(
            "is-inside-search",
            "global-lg:grow global-lg:relative global-xl:max-w-640 global-lg:mr-20",
            e,
          )}
          data-section-name="search"
        >
          {n.jsx(gt, {
            theme: u,
            children: ((k = f == null ? void 0 : f.search) == null ? void 0 : k.button) || "Search",
          })}
          {n.jsxs(pt, {
            children: [
              n.jsx(ft, {}),
              n.jsx(it, { dataComponentName: "search-prediction", onResultClick: a }),
              n.jsx(vt, { dataComponentName: "search-results", onResultClick: a }),
            ],
          })}
        </div>
      </n.Fragment>
    )
  );
}
function G({ children: e, order: s, as: t = "li", itemDelay: r, itemClassName: a, ...c }) {
  const d = t;
  let o = {};
  return (
    (t === "li" || t === "h1") && (o = c),
    n.jsx(d, {
      ...o,
      className: B(
        "global-lg:motion-safe:-translate-y-full global-lg:motion-safe:opacity-0 global-lg:motion-safe:animate-nav-item-in",
        "ease-out",
        a,
        c.className,
      ),
      style: { animationDelay: `${500 + s * (r ?? 20)}ms` },
      children: e,
    })
  );
}
function St({
  shopifyButton: e,
  freeTrialLink: s,
  isMenuOpen: t,
  onMenuToggle: r,
  theme: a,
  itemDelay: c,
  itemClassName: u,
}) {
  const h = E((d) => d.isClosed);
  return (
    <ul
      className={S(
        "flex ml-auto gap-10 global-sm:gap-20 items-center",
        !h && "global-lg:hidden global-xl:flex",
      )}
    >
      <n.Fragment>
        <G
          className="hidden global-lg:block"
          data-section-name="global-nav"
          order={3}
          itemDelay={c}
          itemClassName={u}
        >
          <M className="navButton text-label-1" {...e}>
            {e.children}
          </M>
        </G>
        <G data-section-name="global-nav" order={4} itemDelay={c} itemClassName={u}>
          <M {...s} className="roundedButton text-label-1" />
        </G>
        <li className="block global-lg:hidden" data-section-name="nav">
          <M
            as="button"
            data-component-name={t ? "close" : "open"}
            onClick={r}
            aria-expanded={t}
            aria-controls="mobile-menu"
            className="inline-flex items-center"
            aria-label="Menu"
          >
            <Q name={W(t ? "MenuClose24" : "Menu24", H.Large)} theme={a === "dark" ? _.White : _.Black} />
          </M>
        </li>
      </n.Fragment>
    </ul>
  );
}
function wt({ description: e, icon: s, name: t, url: r }) {
  const a = (
      <div className="flex gap-10 items-center" data-nosnippet={!0}>
        <img data-nosnippet={!0} alt={t} src={s} height={24} width={24} loading="lazy" />
        <div className="items-center gap-8">
          <p className="text-label-2 text-g7">{t}</p>
          {e && <p className="text-label-3 text-g5">{e}</p>}
        </div>
      </div>
    ),
    c =
      "focus-ring flex link2 px-10 text-d1 gap-10 no-underline items-center py-7 first-of-type:pt-10 last-of-type:pt-10";
  return n.jsx(
    "li",
    {
      className:
        "relative hover:bg-g2 hover:first-of-type:rounded-t-[4px] hover:last-of-type:rounded-b-[4px] border-b last-of-type:border-none",
      children: r ? (
        <Y
          to={r}
          aria-label={t}
          rel="noopener noreferrer"
          target="_blank"
          className={c}
          data-component-name="cta-link"
        >
          {a}
        </Y>
      ) : (
        <span aria-current="page" className={c}>
          {a}
        </span>
      ),
    },
    `list-dropdown-item-${t}`,
  );
}
function Et(e, s) {
  const t = e.slice(0, 4);
  if (t.some((a) => a.editionKey === s)) return t;
  const r = e.find((a) => a.editionKey === s);
  return r ? [...t.slice(0, 3), r] : t;
}
function Ne({
  dropdownId: e,
  isMenuOpen: s,
  isOpen: t,
  setIsOpen: r,
  locale: a,
  currentEdition: c,
  theme: u = _.Black,
  dropdownItems: h,
  ...d
}) {
  var w, N, R, j;
  const o = p.useContext(D),
    g = Et(h ?? [], c);
  be(".all-editions-dropdown-picker", t, () => r(!1));
  const x = B(
      S(
        t
          ? "visible opacity-100 delay-100 z-10"
          : "pointer-events-none invisible opacity-0 delay-0 global-lg:-translate-y-10 translate-y-50",
      ),
      "fixed global-lg:absolute left-0 bottom-0 global-lg:bottom-auto w-full global-lg:w-220 rounded-t-[4px] global-lg:rounded-b-[4px] shadow transition-[opacity,visibility,translate] duration-300 motion-reduce:transition-none bg-white",
    ),
    m = { "aria-labelledby": `${e}-button`, "aria-hidden": !t },
    l = W(t ? "ChevronUp16" : "ChevronDown16"),
    b = (
      <M
        aria-expanded={t}
        aria-controls={`${e}-expandable-section`}
        data-component-name={`${e}-button-${t ? "close" : "open"}`}
        id={`${e}-button`}
        onClick={() => r(!t)}
        as="button"
        {...d}
      >
        {((N = (w = o == null ? void 0 : o.allEditions) == null ? void 0 : w.navigationData) == null
          ? void 0
          : N.heading) || "All Editions"}
        {l && <Q name={l} theme={u} />}
      </M>
    );
  return (
    <div className="all-editions-dropdown-picker relative">
      {b}
      {n.jsx(xe, { isMenuOpen: s, isOpen: t, onClick: () => r(!1) })}
      <ul className={B(S("mt-8 group", x))} id={`${e}-expandable-section`} {...m}>
        {g.map(({ description: v, editionKey: y, logoUrl: k, name: i, url: C }) =>
          n.jsx(wt, { description: v, icon: k || je(y), name: i, url: C }, `${e}-list-item-${i}`),
        )}
        <li className="relative hover:bg-g2 hover:last-of-type:rounded-b-[4px]">
          <Y
            to={he({ baseUrl: ee, locale: a, path: "editions" })}
            aria-label={(R = o == null ? void 0 : o.viewAllEditions) == null ? void 0 : R.button}
            rel="noopener noreferrer"
            target="_blank"
            className="focus-ring flex link2 p-15 text-d1 gap-10 no-underline items-center justify-center"
            data-component-name="view-all-editions-link"
          >
            <span className="flex items-center gap-4 text-g7 text-label-1">
              {(j = o == null ? void 0 : o.viewAllEditions) == null ? void 0 : j.button}
              <Q name={Qe.ArrowDiagonal16} />
            </span>
          </Y>
        </li>
      </ul>
    </div>
  );
}
function jt({
  allEditionsButton: e,
  locale: s,
  currentEdition: t,
  isMenuOpen: r,
  isAllEditionsDropdownOpen: a,
  setIsAllEditionsDropdownOpen: c,
  search: u,
  hasAllEditionsDropdown: h,
  iconTheme: d,
  itemDelay: o,
  itemClassName: f,
  allEditionsDropdownItems: g,
}) {
  const x = re(),
    m = E((b) => b.isClosed),
    l = (b) => {
      (c(b), b && !m && x());
    };
  return (
    <ul className="hidden global-lg:flex grow ml-40 gap-24 items-center" data-section-name="global-nav">
      {h && (
        <G order={1} itemDelay={o} itemClassName={f}>
          <Ne
            locale={s}
            className={"navButton text-label-1 [&>.icon]:transition-colors [&>.icon]:duration-300!"}
            dropdownId="all-editions-dropdown"
            currentEdition={t}
            isMenuOpen={r}
            isOpen={a}
            setIsOpen={l}
            theme={d}
            dropdownItems={g}
            {...e}
          />
        </G>
      )}
      <G className="grow" order={2} itemDelay={o} itemClassName={f}>
        {u}
      </G>
    </ul>
  );
}
const Nt = ({ className: e }) => (
  <svg
    className={e}
    xmlns="http://www.w3.org/2000/svg"
    width="18"
    height="19"
    fill="none"
    viewBox="0 0 18 19"
  >
    <path
      fill="currentColor"
      d="m11.975 2.421-.54.167a3.775 3.775 0 0 0-.258-.634C10.796 1.226 10.237.84 9.56.84h-.002c-.047 0-.093.004-.14.009a1.124 1.124 0 0 0-.061-.07C9.062.463 8.684.309 8.232.322 7.359.348 6.49.978 5.785 2.098c-.496.787-.873 1.778-.98 2.543l-1.719.532c-.506.16-.522.175-.588.651-.05.362-1.373 10.598-1.373 10.598l10.983 1.9V2.399a.67.67 0 0 0-.133.022Zm-2.536.785-1.852.574c.18-.686.518-1.369.935-1.815.156-.167.373-.352.63-.458.24.504.293 1.217.287 1.7ZM8.25.903a.886.886 0 0 1 .525.139 2.531 2.531 0 0 0-.678.527c-.555.595-.98 1.519-1.149 2.41l-1.521.47C5.727 3.048 6.903.943 8.25.904ZM6.551 8.891c.06.935 2.517 1.139 2.655 3.328.109 1.721-.913 2.899-2.386 2.992-1.767.111-2.74-.93-2.74-.93l.374-1.594s.98.739 1.763.69c.512-.033.695-.45.677-.743-.077-1.22-2.078-1.148-2.205-3.15-.106-1.685 1-3.393 3.442-3.547.942-.059 1.423.181 1.423.181l-.559 2.089s-.623-.283-1.36-.237c-1.083.067-1.095.75-1.084.921Zm3.468-5.864c-.006-.442-.059-1.057-.265-1.589.662.126.989.875 1.126 1.322l-.86.267ZM12.47 18.278l4.557-1.133S15.065 3.882 15.053 3.791a.174.174 0 0 0-.158-.147c-.066-.005-1.348-.025-1.348-.025s-.782-.76-1.075-1.047v15.706h-.001Z"
    />
  </svg>
);
function Rt({
  to: e,
  titleClickCallback: s,
  translations: t,
  currentEdition: r,
  hasBagSvg: a = !1,
  itemDelay: c,
  itemClassName: u,
}) {
  var o, f, g, x, m;
  const h = r.toLowerCase(),
    d =
      ((x =
        (g =
          (f = (o = t == null ? void 0 : t.allEditions) == null ? void 0 : o.navigationData) == null
            ? void 0
            : f.links) == null
          ? void 0
          : g[h]) == null
        ? void 0
        : x.name) ||
      pe(h) ||
      "";
  return (
    <G as="h1" order={0} itemDelay={c} itemClassName={u}>
      <Y
        to={e}
        className="focus-ring py-5 flex gap-8 items-center rounded-[4px] no-underline text-label-1 back-to-top"
        onClick={s || void 0}
        data-scroll-to-top={!0}
      >
        {a && <Nt className="size-24 global-lg:size-18" />}
        <span className="flex flex-col gap-2 global-lg:flex-row global-lg:gap-8">
          <span>{((m = t == null ? void 0 : t.nav) == null ? void 0 : m.heading) || "Shopify Editions"}</span>
          <span className="opacity-60">{d}</span>
        </span>
      </Y>
    </G>
  );
}
function kt({
  allEditionsButton: e,
  locale: s,
  currentEdition: t,
  isMenuOpen: r,
  isAllEditionsDropdownOpen: a,
  className: c,
  mobileMenu: u,
  theme: h,
  iconTheme: d,
  shopifyButton: o,
  search: f,
  setIsAllEditionsDropdownOpen: g,
  hasAllEditionsDropdown: x,
  allEditionsDropdownItems: m,
}) {
  const l = W("ExternalLink24");
  return (
    <div className={S(c, r ? "grid-rows-[1fr]" : "grid-rows-[0fr]")} id="mobile-menu">
      <div className={S("overflow-hidden transition-opacity duration-300")}>
        <div
          className="overflow-y-auto h-[calc(100dvh-60px)] no-scrollbar flex justify-between flex-col"
          data-lenis-prevent={!0}
        >
          {u && p.isValidElement(u) && p.cloneElement(u)}
          <ul className="text-base flex flex-col items-start py-20" data-section-name="global-nav">
            {x && (
              <li className="w-full">
                <Ne
                  locale={s}
                  currentEdition={t}
                  className={S(
                    "mobileNavItem text-label-menu border-t",
                    h === "dark" ? "border-g6" : "border-g3",
                  )}
                  dropdownId="mobile-all-editions-dropdown"
                  isMenuOpen={r}
                  isOpen={a}
                  theme={d}
                  setIsOpen={g}
                  dropdownItems={m}
                  {...e}
                />
              </li>
            )}
            <li className="w-full">{f}</li>
            <li className="w-full">
              <M
                className={S("mobileNavItem text-label-menu", h === "dark" ? "border-g6" : "border-g3")}
                {...o}
              >
                {o.children}
                {l && <Q name={l} />}
              </M>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
function Ct({ href: e, label: s }) {
  return (
    <a
      className={S(
        "-translate-y-full absolute z-10 flex h-full px-20 items-center no-underline rounded-t-none top-0 transition-all focus-visible:translate-y-0 focus-ring",
        "bg-g1 text-g7",
      )}
      href={e}
    >
      {s}
    </a>
  );
}
function Lt(e, s, t) {
  var c, u, h, d, o;
  const r = t
    ? {
        as: "a",
        href: t.href,
        children: t.label,
        "data-component-name": t.dataComponentName || "contact-cta",
      }
    : {
        as: "a",
        href: Ue({ ...e, language: e.language.toLowerCase() }),
        children:
          ((u = (c = s == null ? void 0 : s.nav) == null ? void 0 : c.navButtonGroups) == null
            ? void 0
            : u.freeTrial) || "Start free trial",
        "data-component-name": "start-free-trial",
      };
  return {
    skipLink: {
      href: "#featured",
      label: ((h = s == null ? void 0 : s.skipLink) == null ? void 0 : h.label) || "Skip to main content",
    },
    allEditionsButton: {
      as: "button",
      children:
        ((o = (d = s == null ? void 0 : s.nav) == null ? void 0 : d.navButtonGroups) == null
          ? void 0
          : o.allEditions) || "All Editions",
      "data-component-name": "all-editions-dropdown",
    },
    shopifyButton: {
      as: "a",
      href: `${ee}/${e.localeShopifyDotCom ? e.localeShopifyDotCom : ""}`,
      target: "_blank",
      children: "Shopify.com",
      "data-component-name": "shopify-com",
    },
    freeTrialLink: r,
  };
}
const Tt = { locale: "en", language: "EN", canonicalUrl: "", localeShopifyDotCom: "" };
function Pt(e, s, t) {
  const r = s || (e === "dark" ? "bg-g7" : "bg-g1"),
    a = t || (e === "dark" ? "text-g1" : "text-g7");
  return {
    base: S(e === "dark" ? "navDark" : "navLight", r, a),
    mobileMenu: S(
      "global-lg:hidden absolute top-60 left-0 w-full grid transition-[grid-template-rows] overflow-clip duration-300 ease-out items-start",
      r,
      a,
    ),
  };
}
function It({
  currentEdition: e,
  editionForSearch: s,
  className: t,
  localeSettings: r = Tt,
  navSettings: a,
  searchQuery: c,
  skipLinkHref: u,
  theme: h = "dark",
  translations: d,
  backgroundClassName: o,
  textClassName: f,
  hasAllEditionsDropdown: g = !0,
  hasLogoBagSvg: x = !0,
  itemDelay: m,
  itemClassName: l,
  localSearchPath: b,
  includePublicSearch: w,
  searchResultEditionKeys: N,
  ctaOverride: R,
  allEditionsDropdownItems: j,
}) {
  var oe;
  const [v, y] = p.useState(!1),
    k = h === "dark" ? _.White : _.Black,
    i = Pt(h, o, f),
    C = Lt(r, d, R),
    { skipLink: te, allEditionsButton: V, shopifyButton: F, freeTrialLink: Re } = C,
    { label: ke, href: Ce } = te,
    { localeShopifyDotCom: Z } = r,
    {
      enableProgressIndicator: Le,
      isMenuOpen: z,
      mobileMenu: Te,
      onMenuToggle: se,
      titleClickCallback: Pe,
    } = a,
    Ie = () => {
      !z || !se || se();
    },
    ae = n.jsx(yt, {
      className: S(h === "dark" ? "border-g6" : "border-g3"),
      isMobileNavOpen: z,
      onResultClick: Ie,
      theme: k,
      currentEdition: s || e,
      locale: Z,
      searchQuery: c,
      localSearchPath: b,
      includePublicSearch: w,
      searchResultEditionKeys: N,
    });
  return (
    <D.Provider value={d}>
      <header
        className={B(
          "antialiased relative transition-[background-color] duration-500",
          i.base,
          t,
          'max-[430px]:[html[lang="fr"]_&_a[data-component-name="start-free-trial"]]:w-115!',
        )}
      >
        <nav
          className={S(
            "max-w-1680 flex items-center mx-auto px-10 global-sm:px-20 py-10 global-lg:px-12 global-lg:py-8 h-60 global-lg:h-50",
            Le && "progress-bar",
          )}
        >
          <Ct href={u || Ce} label={ke} />
          <Rt
            to={he({ baseUrl: "", locale: Z, path: ((oe = ze(e)) == null ? void 0 : oe.path) || "" })}
            titleClickCallback={Pe}
            translations={d}
            currentEdition={e}
            hasBagSvg={x}
            itemDelay={m}
            itemClassName={l}
          />
          {n.jsx(jt, {
            allEditionsButton: V,
            search: ae,
            locale: Z,
            currentEdition: e,
            isMenuOpen: z,
            isAllEditionsDropdownOpen: v,
            setIsAllEditionsDropdownOpen: y,
            hasAllEditionsDropdown: g,
            iconTheme: k,
            itemDelay: m,
            itemClassName: l,
            allEditionsDropdownItems: j,
          })}
          <St
            shopifyButton={F}
            freeTrialLink={Re}
            isMenuOpen={z}
            onMenuToggle={se}
            theme={h}
            itemDelay={m}
            itemClassName={l}
          />
          {n.jsx(kt, {
            className: i.mobileMenu,
            allEditionsButton: V,
            locale: Z,
            currentEdition: e,
            isMenuOpen: z,
            isAllEditionsDropdownOpen: v,
            theme: h,
            iconTheme: k,
            shopifyButton: F,
            search: ae,
            setIsAllEditionsDropdownOpen: y,
            mobileMenu: Te,
            hasAllEditionsDropdown: g,
            allEditionsDropdownItems: j,
          })}
        </nav>
      </header>
    </D.Provider>
  );
}
const $ = O((e) => ({
    isMenuOpen: !1,
    searchQuery: "",
    setIsMenuOpen: (s) => e((t) => (s === t.isMenuOpen ? t : { isMenuOpen: s })),
    setSearchQuery: (s) => e((t) => (s === t.searchQuery ? t : { searchQuery: s })),
  })),
  At = () => {
    const e = Me(),
      s = fe((o) => (o.isLargeDesktop === null ? !1 : !o.isLargeDesktop)),
      [t] = J(),
      r = $((o) => o.isMenuOpen),
      a = $((o) => o.searchQuery),
      c = $((o) => o.setIsMenuOpen),
      u = $((o) => o.setSearchQuery),
      h = p.useCallback(() => {
        t.size !== 0 && e({ search: "" }, { preventScrollReset: !0 });
      }, [e, t]),
      d = () => {
        c(!r);
      };
    return (
      p.useEffect(() => {
        const o = t.get("q");
        o !== a && u(o || "");
      }, [t, a, c, u]),
      p.useEffect(() => {
        s || !r || h();
      }, [h, r, s]),
      { isMenuOpen: r, handleMenuToggle: d }
    );
  };
function Dt(e) {
  const s = e.searchParams.get("utm_campaign");
  return s !== null && _e.includes(s);
}
function Mt(e, s) {
  const t = e ? `/${e}` : "",
    r = new URL(`${ee}${t}/plus/contact`);
  return (
    s.searchParams.forEach((a, c) => {
      c.startsWith("utm_") && r.searchParams.set(c, a);
    }),
    r.toString()
  );
}
const $t = S(
    "relative flex items-center justify-between px-20 py-20 w-full rounded-none pointer-events-auto",
    "hover:bg-transparent",
    "hover:text-current",
    "no-underline hover:no-underline",
  ),
  Bt = p.forwardRef(function (
    {
      as: s = "button",
      children: t,
      textColorClassName: r = "text-white",
      clickHandler: a,
      ariaLabel: c,
      className: u,
      href: h,
      type: d,
      preventScrollReset: o = !1,
      dataComponentName: f,
      index: g,
      handle: x,
    },
    m,
  ) {
    const { handleClick: l } = Ke({ index: g, handle: x }),
      b = (N) => {
        (l(N, g), a == null || a(N));
      },
      w = B(S($t, "menu", r, u));
    return s === "link" && h ? (
      <Y
        to={h}
        className={w}
        aria-label={c}
        ref={m}
        onClick={b}
        preventScrollReset={o}
        {...(f && { "data-component-name": f })}
      >
        <span
          className="text-light font-bold text-[24px] leading-[95%] tracking-[-0.48px]"
          style={{ fontFamily: '"PP Neue Montreal", sans-serif' }}
        >
          {t}
        </span>
      </Y>
    ) : (
      <button
        className={w}
        onClick={b}
        aria-label={c}
        type={d}
        ref={m}
        {...(f && { "data-component-name": f })}
      >
        <span
          className="text-light font-bold text-[24px] leading-[95%] tracking-[-0.48px]"
          style={{ fontFamily: '"PP Neue Montreal", sans-serif' }}
        >
          {t}
        </span>
      </button>
    );
  }),
  _t = p.memo(Bt);
function Ot({ style: e = "desktop", navItems: s, backgroundClassName: t, clickHandler: r }) {
  return (
    <ul className={S(t, "mobile-nav-list")}>
      {s.map((a, c) =>
        n.jsx(
          "li",
          {
            className: S(e === "desktop" && "flex", "border-t border-white/10 last:border-b relative"),
            children: n.jsx(_t, {
              as: "link",
              href: `#${a.handle}`,
              handle: a.handle,
              index: c + 1,
              clickHandler: r,
              dataComponentName: "menu-item-link",
              className: "px-0",
              children: a.title,
            }),
          },
          `${a.id}-nav-item`,
        ),
      )}
    </ul>
  );
}
function Qt({ globalContent: e }) {
  const { privacyPolicy: s, termsOfService: t, privacyPolicyUrl: r, termsOfServiceUrl: a } = e || {};
  return (
    <div className="flex flex-col space-y-12 items-start">
      <p className="bodycopy-1">{"© Shopify Inc"}</p>
      {a && t && (
        <a
          href={a}
          target="_blank"
          rel="noopener noreferrer"
          className="narrative-4 no-underline hover:underline"
        >
          {t}
        </a>
      )}
      {r && s && (
        <a
          href={r}
          target="_blank"
          rel="noopener noreferrer"
          className="narrative-4 no-underline hover:underline"
        >
          {s}
        </a>
      )}
    </div>
  );
}
function Ut({ children: e, globalContent: s }) {
  return (
    <div className="relative flex flex-col">
      <div className="relative z-10 flex items-start sm-tablet:items-center justify-center">
        <div className="w-full sm-tablet:max-w-[369px] px-20 flex flex-col sm-tablet:mt-40">
          {e}
          <div className="mt-20 mb-30 sm-tablet:mb-40">
            <Qt globalContent={s} />
          </div>
        </div>
      </div>
    </div>
  );
}
const Kt = "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mobile-bg.png?v=1760987556",
  Vt = "https://cdn.shopify.com/s/files/1/0951/3130/4218/files/tablet-bg.png?v=1760987557",
  Ft = () => {
    const e = new Image(),
      s = new Image();
    ((e.src = Kt), (s.src = Vt));
  },
  zt = () => {
    typeof window > "u" ||
      !document.body ||
      ((document.body.style.overflow = "hidden"),
      (document.body.style.height = "100vh"),
      (document.body.style.height = "100dvh"));
  },
  ne = () => {
    typeof window > "u" ||
      !document.body ||
      ((document.body.style.overflow = ""), (document.body.style.height = ""));
  };
function Xt({
  globalStrings: e,
  localeDetails: s,
  locale: t,
  canonicalUrl: r,
  skipLinkHref: a,
  navItems: c,
  globalContent: u,
  allEditionsDropdownItems: h,
  searchResultEditionKeys: d,
}) {
  var y, k;
  const { handleMenuToggle: o } = At(),
    f = fe((i) => (i.isMobileNav === null ? !1 : i.isMobileNav)),
    g = $((i) => i.isMenuOpen),
    x = $((i) => i.searchQuery),
    m = $((i) => i.setIsMenuOpen),
    l = p.useRef(!1),
    b = ce((i) => i.theme),
    w = ce((i) => i.hasScrolled),
    [N, R] = p.useState(void 0),
    j =
      (k = (y = e == null ? void 0 : e.nav) == null ? void 0 : y.navButtonGroups) == null
        ? void 0
        : k.letsTalk;
  (p.useEffect(() => {
    if (typeof window > "u") return;
    const i = new URL(window.location.href);
    if (Dt(i)) {
      const C = Mt(t, i);
      R({ label: j ?? "Let's talk", href: C, dataComponentName: "plus-contact-cta" });
    }
  }, [t, j]),
    p.useEffect(() => {
      const i = () => {
          l.current || (Ft(), (l.current = !0));
        },
        C = document.querySelector('[aria-controls="mobile-menu"]');
      if (C)
        return (
          C.addEventListener("mouseenter", i),
          C.addEventListener("focus", i),
          () => {
            (C.removeEventListener("mouseenter", i), C.removeEventListener("focus", i));
          }
        );
    }, []),
    p.useEffect(() => {
      if (!f) {
        (m(!1), ne());
        return;
      }
      const i = $.subscribe((C) => {
        C.isMenuOpen && f ? zt() : ne();
      });
      return () => {
        (i(), ne());
      };
    }, [f, m]));
  const v = p.useCallback(() => {
    m(!1);
  }, [m]);
  return (
    <div
      data-nosnippet={!0}
      data-lenis-prevent={!0}
      className={S("fixed top-0 left-0 w-full z-9999 [&>a]:no-underline", "print:hidden")}
      style={{ viewTransitionName: "navigation" }}
    >
      <div
        className={
          "hidden global-lg:block [html[data-nav-theme='dark'][data-nav-bg='solid']_&]:opacity-75 opacity-0 transition-opacity duration-300 inset-0 bg-gradient-to-b from-black to-transparent absolute pointer-events-none"
        }
      />
      <div
        className={
          "hidden global-lg:block [html[data-nav-theme='light'][data-nav-bg='solid']_&]:opacity-75 opacity-0 transition-opacity duration-300 inset-0 bg-gradient-to-b from-grey-light to-transparent absolute pointer-events-none"
        }
      />
      <It
        backgroundClassName={S(
          g
            ? 'bg-black bg-[url("https://cdn.shopify.com/s/files/1/0951/3130/4218/files/mobile-bg.png?v=1760987556")] sm-tablet:bg-[url("https://cdn.shopify.com/s/files/1/0951/3130/4218/files/tablet-bg.png?v=1760987557")] bg-cover bg-center bg-no-repeat bg-fixed'
            : w
              ? "bg-black"
              : "bg-transparent",
          "global-lg:relative duration-300 global-lg:duration-0 global-lg:bg-transparent mobile-ul-nav transition-colors",
        )}
        currentEdition={P.winter2026}
        localeSettings={{
          locale: s.localeSignUp,
          language: s.language,
          localeShopifyDotCom: t,
          canonicalUrl: r,
        }}
        itemDelay={40}
        itemClassName="ease-out-cubic"
        navSettings={{
          isMenuOpen: g,
          onMenuToggle: o,
          titleClickCallback: () => {
            if (f) {
              const i = document.getElementById("main");
              (i && i.scrollTo({ top: 0, behavior: "smooth" }), m(!1));
            }
          },
          mobileMenu: (
            <Ut globalContent={u}>
              <Ot style="mobile" navItems={c} clickHandler={v} />
            </Ut>
          ),
        }}
        searchQuery={x}
        theme={b}
        translations={e}
        skipLinkHref={a}
        ctaOverride={N}
        allEditionsDropdownItems={h}
        searchResultEditionKeys={d}
      />
    </div>
  );
}
export { Xt as default, zt as lockScroll, ne as unlockScroll };
