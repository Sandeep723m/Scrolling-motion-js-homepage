# DevTools audit · Winter ’26 Renaissance Edition

Reference: https://www.shopify.com/editions/winter2026. The capture uses the English public build with Oxygen asset directory `5373932`.

## Elements

- `[data-section-id="hero"]` defines the hero scroll region; the visible artwork is drawn into the fixed WebGL canvas, not a stack of DOM layers. The overlay title, frame and line effects have separate SVG/CSS transitions.
- `[data-section-name="side-and-lines"]` exposes initialization, scroll and sidebar readiness states. Inspect `[data-section-name="side-nav"]` for chapter link variants and scroll behavior.
- The twelve chapter IDs are `sidekick`, `agentic`, `online`, `retail`, `marketing`, `checkout`, `operations`, `shop-app`, `b2b`, `finance`, `shipping`, and `developer`. Product cards expose their individual handle via `[data-component-name="product"]` and `data-component-extra-handle`.
- The Editions dropdown uses `aria-expanded`. Search opens a labelled combobox, predictive results and keyboard-selected options.
- Video launch controls use `[data-component-name="cta-open-video-modal"]` and `data-transition-id`; button hover, focus and press styling is in the published CSS. The original modal component owns the open/close transitions.
- Visibility thresholds, chapter positions, scroll events, CSS scroll-driven support and reduced-motion behavior are handled by the published frontend.

## Sources

In DevTools → Sources, expand the local host → **assets**. Use **Pretty print** on bundled scripts before reading them.

| File | What to inspect |
| --- | --- |
| `entry.client-CXIPWjPz.js`, `manifest-d8307e6a.js` | Remix hydration, route modules and streamed loader data |
| `(_locale).editions.winter2026-C_eZTJ-J.js` | Section measurement, scroll orchestration, timing and entrance state, navigation and modal state |
| `Background-D6Nn0ydO.js`, `Effects-TiiwgDE-.js` | Three.js/R3F scene assembly, renderer and postprocessing |
| `HeroScene-CLTtPXdw.js`, `SidekickScene-EhsADPuO.js`, other `*Scene-*.js` | Scene-specific camera, clip, interaction and texture logic |
| `index-CMQ6Y8fQ.js`, `public/media/**/**theatre-project-state*.json` | Theatre.js runtime and original animation timelines |
| `RiveInner-DTWVIoo3.js`, `rive-DN8nxF7J.js`, `public/runtime/rive/` | Rive components and local WASM renderer |
| `GlobalNavigationContainer-BvFXr3VM.js`, `Button-D3jt3EHI.js`, `tailwind-G-N6aznT.css` | Menu, hover/pressed/focus states, responsive navigation and search |

This build does not add GSAP or Framer Motion. The captured motion comes from the site's bundled scene code, Theatre.js, Rive and CSS. Local changes are limited to asset paths, a quality override, analytics/session isolation, and local search responses. Original sources are minified and private source maps were not used.

## Verification

- Compared the published and local browser builds in Chromium and confirmed the same twelve chapters render. The local desktop build hydrated, rendered the WebGL entrance and Sidekick scene, and scrolled to Sidekick from the chapter navigation.
- Tested predictive and full local search with "workflow", and opened the Sidekick video dialog. External video playback availability depends on its host.
- Confirmed the mobile layout hydrates at 390 × 844 and the archive starts after a clean extraction. Rendering and transition timing can vary with GPU, browser and CDN loading. Not every interaction, physics path or animation frame was compared.
