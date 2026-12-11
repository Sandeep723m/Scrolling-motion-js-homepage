# Winter ’26 React Preview

A local React adaptation of the published [Shopify Winter ’26 Renaissance Edition](https://www.shopify.com/editions/winter2026). The edition page, navigation, dialogs and chapter scenes have editable JSX under `src/react`. The captured HTML and Remix loader data provide the initial page that these modules hydrate.

The local snapshot includes JavaScript, fonts, WASM, and selected scene assets. Other media and models load from their original CDN URLs.

## Rights and reuse

The source edition is credited to Shopify. Shopify and other rights holders retain their respective rights in the branding, code, artwork, fonts, media, and other materials included or referenced here.

For public hosting or redistribution, use materials you own or have permission to use for that purpose. Replace materials outside the scope of your permission, and preserve any notices or credits required by the applicable terms. For Shopify branding, consult the [Shopify trademark guidelines](https://www.shopify.com/legal/trademarks).

## Run on a Mac

1. Extract the archive. Open **Shopify-Winter26.code-workspace** in VS Code.
2. With Node.js 20 or newer, run `npm ci`, then `npm run dev`.
3. Open the address printed in the terminal. Use a WebGL2-capable Chrome or Edge with graphics acceleration enabled. Give the opening scene time to load before scrolling. Stop the server with Control-C.

Use the left chapter navigation on desktop or the menu on mobile. The original build automatically selects scene quality. If it runs slowly, try adding `?quality=low`; `?quality=fallback` explicitly selects the original image-based fallback. Neither option is required on the default URL.

## Edit the React code

| File | What to edit |
| --- | --- |
| `src/react/WinterEdition.jsx` | Page composition, chapter sections, cards, sidebar, scroll hooks, and modals |
| `src/react/Root.jsx` and `src/react/GlobalNavigationContainer.jsx` | Document shell, global navigation, and search |
| `src/react/*Scene.jsx` | Hero and chapter scene composition |
| `src/react/Background.jsx`, `src/react/Effects.jsx`, and `src/react/RiveInner.jsx` | Renderer integration, Theatre.js effects, and Rive playback |

Save a JSX change and reload the browser. The server recompiles changed modules on request and exposes inline source maps in DevTools. The mapping in `src/react/modules.json` preserves the asset URLs used by the Remix manifest and lazy scene imports.

The recovered sources still contain some build-generated names and library code. React, Remix, Theatre.js, Rive, styles, timeline data, and other runtime dependencies come from the captured assets. Changes to the initial markup may require updating the corresponding HTML snapshots in `public/` to keep server markup and React hydration aligned.

## Scope

- The main English page, its 12 chapters, its linked video detail URLs, and the published key-popup entry point.
- The compact capture contains the key-popup loading screen. The popup script and stylesheet referenced by that route are missing from the archive.
- The original React/Remix startup data, bundled CSS, WebGL/Three.js scene code, Theatre.js timelines, Rive runtime, fonts and captured motion assets. Some images, videos and demo media still use their original public Shopify CDN; an internet connection is needed for those resources.
- The original search UI using a **local index of this edition's cards**, not Shopify's private, site-wide search service. Search terms stay in the local process and are not stored.
- The local server does not activate Shopify merchant sessions, analytics, ads or storefront backends. External product, signup and demo links still lead to their original sites. No deployment was performed.

See **DEVTOOLS-AUDIT.md** for file locations, and **ASSET-MANIFEST.json** for the exact localized media and hashes.
