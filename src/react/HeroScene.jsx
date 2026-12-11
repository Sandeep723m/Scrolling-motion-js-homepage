import { j as e } from "./components-BdJai906.js";
import { u as useTheatreSheet, S as TheatreSheet, E as SceneEffects } from "./Effects-TiiwgDE-.js";
import {
  E as SceneEnvironment,
  C as SceneCamera,
  P as SceneParticles,
  B as SceneButterflies,
  a as SceneLight,
  A as SceneAsset,
} from "./Butterflies-D851Dusc.js";
import "./rive-DN8nxF7J.js";
import "./index-CMQ6Y8fQ.js";
import "./index-BYdhAta1.js";
import "./(_locale).editions.winter2026-C_eZTJ-J.js";
import "./constants-WbGUssu_.js";
import "./Button-D3jt3EHI.js";
import "./meta-CwiYJk4F.js";
import "./Background-D6Nn0ydO.js";
import "./useLogError-e9m255jy.js";
function HeroScene({ sectionIndex: r, data: t }) {
  var o, a;
  const s = useTheatreSheet({
    name: "HeroScene",
    stateUrl: (o = t.backgroundAnimation) == null ? void 0 : o.url,
    sectionIndex: r,
  });
  return s ? (
    <TheatreSheet sheet={s}>
      <SceneEnvironment />
      <SceneCamera theatreKey="camera" cameraName={t.customCameraName} />
      <SceneEffects theatreKey="effects" />
      <SceneParticles theatreKey="particles" />
      <SceneButterflies theatreKey="butterflies" />
      <SceneLight theatreKey="light-1" position={[-0.5, 0, 0.5]} color="#ff0000" />
      <SceneLight theatreKey="light-2" position={[0.5, 0, 0.5]} color="#0000ff" />
      {(a = t.backgroundAssets) == null
        ? void 0
        : a.map((i, m) => (
            <SceneAsset
              url={i.url}
              theatreKey={`asset-${m + 1}`}
              sectionIndex={r}
              key={i.id ?? `asset-${m + 1}`}
            />
          ))}
    </TheatreSheet>
  ) : null;
}
export { HeroScene as HeroScene };
