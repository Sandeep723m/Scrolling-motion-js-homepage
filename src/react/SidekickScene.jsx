import { j as t } from "./components-BdJai906.js";
import { u as useTheatreSheet, S as TheatreSheet, E as SceneEffects } from "./Effects-TiiwgDE-.js";
import {
  E as SceneEnvironment,
  P as SceneParticles,
  B as SceneButterflies,
  C as SceneCamera,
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
function SidekickScene({ sectionIndex: r, data: e }) {
  var s, o;
  const i = useTheatreSheet({
    name: "SidekickScene",
    stateUrl: (s = e.backgroundAnimation) == null ? void 0 : s.url,
    sectionIndex: r,
  });
  return i ? (
    <TheatreSheet sheet={i}>
      <SceneEnvironment />
      <SceneEffects theatreKey="effects" />
      <SceneParticles theatreKey="particles" />
      <SceneButterflies theatreKey="butterflies" />
      <SceneCamera theatreKey="camera" position={[0, 0, 4]} tilt={[0, 0.2]} cameraName={e.customCameraName} />
      <SceneLight theatreKey="light-1" position={[-0.5, 0, 0.5]} color="#ff0000" intensity={0} />
      <SceneLight theatreKey="light-2" position={[0.5, 0, 0.5]} color="#0000ff" intensity={0} />
      {(o = e.backgroundAssets) == null
        ? void 0
        : o.map((a, n) => (
            <SceneAsset url={a.url} theatreKey={`asset-${n + 1}`} sectionIndex={r} key={a.id} />
          ))}
    </TheatreSheet>
  ) : null;
}
export { SidekickScene as SidekickScene };
