import { r as a, j as i } from "./components-BdJai906.js";
import { u as j, W as A, L as x, l as M, m as P, V as O, d as w } from "./Background-D6Nn0ydO.js";
import { d as m, o as F, a as C } from "./(_locale).editions.winter2026-C_eZTJ-J.js";
import { a as I, u as useTheatreSheet, S as TheatreSheet, E as SceneEffects } from "./Effects-TiiwgDE-.js";
import {
  u as H,
  b as E,
  E as SceneEnvironment,
  B as SceneButterflies,
  C as SceneCamera,
  P as SceneParticles,
  a as SceneLight,
  A as SceneAsset,
} from "./Butterflies-D851Dusc.js";
import { t as V } from "./index-C-MRT9hK.js";
import { u as G } from "./useObjectInteraction-DD2okXuF.js";
import { d as g } from "./index-CMQ6Y8fQ.js";
import "./rive-DN8nxF7J.js";
import "./constants-WbGUssu_.js";
import "./Button-D3jt3EHI.js";
import "./useLogError-e9m255jy.js";
import "./meta-CwiYJk4F.js";
import "./index-BYdhAta1.js";
const Q = 300,
  W = 200;
function $() {
  const { size: f } = j(),
    [u, d] = a.useState(null),
    h = a.useRef(null),
    s = a.useRef(null),
    e = a.useRef(null),
    t = a.useRef({ hover: 0 }),
    { handleClickTracking: l } = V(),
    p = a.useMemo(() => {
      const c = new A(f.width, f.height, {
        format: M,
        minFilter: x,
        magFilter: x,
        generateMipmaps: !1,
        depthBuffer: !0,
        stencilBuffer: !1,
      });
      return ((e.current = c), c);
    }, [f.width, f.height]);
  return (
    a.useMemo(() => {
      s.current = new P();
    }, []),
    a.useEffect(() => {
      e.current && m.getState().setHatMaskTexture(e.current.texture);
    }, [p]),
    H("checkout-hat", (c) => {
      if (((h.current = c), d(c), s.current)) {
        s.current.clear();
        const n = c.clone();
        s.current.add(n);
      }
      c.onBeforeRender = (n, o, y) => {
        if (!s.current || !e.current) return;
        const b = n.getRenderTarget();
        (n.setRenderTarget(e.current),
          n.setClearColor(0, 0),
          n.clear(),
          n.render(s.current, y),
          n.setRenderTarget(b));
      };
    }),
    G(u, {
      onPointerEnter: () => {
        typeof window > "u" ||
          !document.body ||
          ((document.body.style.cursor = "pointer"),
          m.getState().preloadModal(),
          E(t.current, {
            hover: 1,
            duration: Q,
            ease: "outQuad",
            onUpdate: () => {
              m.getState().setHatHoverIntensity(t.current.hover);
            },
          }));
      },
      onPointerLeave: () => {
        typeof window > "u" ||
          !document.body ||
          ((document.body.style.cursor = ""),
          E(t.current, {
            hover: 0,
            duration: W,
            ease: "inQuad",
            onUpdate: () => {
              m.getState().setHatHoverIntensity(t.current.hover);
            },
          }));
      },
      onClick: () => {
        const c = document.createElement("div");
        c.setAttribute("data-section-name", "checkout");
        const n = document.createElement("button");
        (n.setAttribute("data-click-enabled", "true"),
          n.setAttribute("data-component-name", "beanie"),
          c.appendChild(n),
          l({ element: n, eventType: "click" }),
          c.remove(),
          n.remove(),
          F());
      },
    }),
    a.useEffect(
      () => () => {
        p.dispose();
      },
      [p],
    ),
    null
  );
}
function q({
  theatreKey: f,
  sobelColor: u = [0.995, 0.995, 0.933],
  fadeCenter: d = [0.5, 0.5],
  targetOffset: h = [0.5, 0, 0],
  targetPos: s = [-0.25, -0.25, 0.25],
}) {
  const e = I(),
    { scene: t } = j(),
    l = a.useRef(null),
    p = m((o) => o.setCheckoutSobelColor),
    k = m((o) => o.setCheckoutFadeCenter),
    S = m((o) => o.setCheckoutTargetOffset),
    R = m((o) => o.setCheckoutTargetPos),
    c = m((o) => o.setCheckoutEffectActive),
    n = {
      sobelColor: g.types.rgba({ r: u[0], g: u[1], b: u[2], a: 1 }),
      fadeCenter: {
        x: g.types.number(d[0], { range: [0, 1], nudgeMultiplier: 0.01 }),
        y: g.types.number(d[1], { range: [0, 1], nudgeMultiplier: 0.01 }),
      },
      targetOffset: {
        x: g.types.number(h[0], { range: [-2, 2], nudgeMultiplier: 0.01 }),
        y: g.types.number(h[1], { range: [-2, 2], nudgeMultiplier: 0.01 }),
        z: g.types.number(h[2], { range: [-2, 2], nudgeMultiplier: 0.01 }),
      },
      targetPos: {
        x: g.types.number(s[0], { range: [-2, 2], nudgeMultiplier: 0.01 }),
        y: g.types.number(s[1], { range: [-2, 2], nudgeMultiplier: 0.01 }),
        z: g.types.number(s[2], { range: [-2, 2], nudgeMultiplier: 0.01 }),
      },
    };
  return (
    a.useEffect(() => {
      !e || l.current || (l.current = e.object(f, n, { reconfigure: !0 }));
    }, [e, f]),
    a.useEffect(() => {
      const o = () => {
        const b = C.getState().activeSection,
          r = t.userData.sectionIndex === b;
        c(r);
      };
      o();
      const y = C.subscribe((b) => b.activeSection, o);
      return () => {
        (y(), c(!1));
      };
    }, [t, c]),
    a.useEffect(() => {
      if (!l.current) return;
      const o = (r) => {
          (p([r.sobelColor.r, r.sobelColor.g, r.sobelColor.b]),
            k([r.fadeCenter.x, r.fadeCenter.y]),
            S([r.targetOffset.x, r.targetOffset.y, r.targetOffset.z]),
            R([r.targetPos.x, r.targetPos.y, r.targetPos.z]));
        },
        y = l.current.onValuesChange((r) => {
          const v = C.getState().activeSection;
          t.userData.sectionIndex === v && o(r);
        }),
        b = C.subscribe(
          (r) => r.activeSection,
          (r) => {
            t.userData.sectionIndex !== r || !l.current || o(l.current.value);
          },
        );
      return () => {
        (y(), b());
      };
    }, [t, p, k, S, R]),
    null
  );
}
const J = 0.05;
function X({ children: f, isModalOpen: u }) {
  const d = a.useRef(null),
    h = a.useRef(new O(0, 0, 0));
  w(() => {
    if (!d.current) return;
    const { checkoutTargetPos: e } = m.getState(),
      t = u ? e[0] : 0,
      l = u ? e[1] : 0,
      p = u ? e[2] : 0;
    (h.current.set(t, l, p), d.current.position.lerp(h.current, J));
  });
  const s = m((e) => e.checkoutTargetOffset);
  return (
    <group
      ref={(e) => {
        d.current = e;
      }}
    >
      {f(u ? s : void 0)}
    </group>
  );
}
function CheckoutScene({ sectionIndex: f, data: u }) {
  var s, e;
  const d = useTheatreSheet({
      name: "CheckoutScene",
      stateUrl: (s = u.backgroundAnimation) == null ? void 0 : s.url,
      sectionIndex: f,
    }),
    h = m((t) => t.isModalOpen);
  return d ? (
    <TheatreSheet sheet={d}>
      {i.jsx($, {})}
      <SceneEnvironment />
      <SceneEffects theatreKey="effects" />
      {i.jsx(q, { theatreKey: "checkout-effect" })}
      <SceneButterflies theatreKey="butterflies" />
      <X isModalOpen={h}>
        {(t) => (
          <SceneCamera
            theatreKey="camera"
            position={[0, 0, 4]}
            cameraName={u.customCameraName}
            targetOffset={t}
          />
        )}
      </X>
      <SceneParticles theatreKey="particles" />
      <SceneLight theatreKey="light-1" position={[-0.5, 0, 0.5]} color="#ff0000" intensity={0} />
      <SceneLight theatreKey="light-2" position={[0.5, 0, 0.5]} color="#0000ff" intensity={0} />
      {(e = u.backgroundAssets) == null
        ? void 0
        : e.map((t, l) => (
            <SceneAsset url={t.url} theatreKey={`asset-${l + 1}`} sectionIndex={f} key={t.id} />
          ))}
    </TheatreSheet>
  ) : null;
}
export { CheckoutScene as CheckoutScene };
