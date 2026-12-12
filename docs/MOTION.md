# Motion and 3D architecture

The site has two visual systems (the particle engine for the archive pages, the 2.5D dioramas for the portfolio) and a small set of rules about who animates what. This file records those rules and the
decisions behind them.

## Who owns what

| Layer | Owns | Files |
|---|---|---|
| Scene engine (Three.js) | The particle field, camera, plaques and badges, pointer and touch response, the only render loop | `src/components/site/scene/` |
| CSS | Reveals, hover and press states, scroll-linked moves (`animation-timeline`), layout transitions | `site.css`, `experience.css`, `reading.css` |
| React | State of interactive pieces. It never talks to WebGL | `src/components/site/*.tsx` |

React and the engine communicate through data attributes on each chapter (`data-form`, `data-active`, `data-turn`, ...)
and three window events: `scene:chapter`, `scene:quality` and `scene:preference`. The attribute contract is documented
at the top of `scene/engine.ts`.

## The 2.5D portfolio (/portifolio)

Since December 2026 the portfolio pages no longer mount the particle engine. Each chapter is a diorama of generated
layers (`src/components/site/depth/`), and the engine above now serves only the archive pages (blog, projetos).

| Piece | Owns | Files |
|---|---|---|
| `World.tsx` | The only loop: writes `--q`, `--e` on every `[data-scene]` (and `--p` where view timelines are missing) and `--dx`, `--dy` on `<html>`; sets `data-near` on scenes around the screen; picks the tier; sleeps when nothing moves (`data-idle`) | `depth/World.tsx` |
| CSS | Every move: layers at depth `--z` become `translate3d` from those variables; CSS 3D rings, orbit and plaques; the static pose | `depth/depth.css` |
| `DepthPlate` | WebGL depth displacement over the hero and contact plates, tier `high` only; the `<picture>` underneath is the content | `depth/DepthPlate.tsx` |
| Scenes | Markup of each diorama, all `aria-hidden`; the chapter text and its buttons carry meaning and keyboard paths | `depth/Scenes.tsx`, `TorvyaScene.tsx`, `OrbitScene.tsx` |
| Assets | Generated masters (outside `public/`) prepared into AVIF + WebP and a typed registry | `scripts/scenes.py`, `depth/assets.ts`, `docs/provenance/portifolio-2-5d.md` |

Tiers (`data-depth` on `<html>`): `static` (reduced motion or motion Off) and the pre-JS page show the composed pose;
`lite` moves layers with scroll only; `balanced` (touch) adds opt-in device tilt; `high` (fine pointer) adds cursor
parallax and the depth shader. On phones each scene is a window at the top of its chapter that dims as the text rises
(`--e`). The vertical parallax is a view-timeline animation of each scene (`ply-depth` in `depth.css`), so the
compositor runs it; only scenes with `data-near` animate or carry `will-change`. Decorative cycles (flow packets, order
tickets) run a few rounds when their chapter comes near, and the closing marquee follows the scroll: nothing on the page
loops forever. Fonts use `display: optional`, so nothing reflows when they arrive. The Torvya plaque faces are drawn by `scene/plaque-faces.ts`, shared with the WebGL plaques.

## Decisions

- **No GSAP.** The engine already maps scroll position to a continuous chapter position and morphs between figures.
  Reveals and scroll-linked moves are CSS. A second timeline library would duplicate both jobs and add its weight to
  every page.
- **Framer Motion is not used by the site.** It remains in `package.json` only for the legacy components in
  `src/components/*.js`, which no route imports.
- **One canvas, one loop.** Plaques, badges and depth dust share the particle field's renderer and frame. Nothing else
  calls `requestAnimationFrame` continuously.
- **MDX compiled with `@mdx-js/mdx` in server components.** Articles ship no MDX runtime to the browser. Code is
  highlighted at build time.
- **No blocking intro.** The hero text is server-rendered and readable at first paint. The field condenses in behind
  it, and the first scroll speeds that up.

## Quality tiers

`scene/quality.ts` picks a tier before three.js is downloaded.

| Tier | When | Particles (desktop / touch) | Pixel ratio | Extras |
|---|---|---|---|---|
| high | capable device | 28,000 / 15,000 | up to 1.75 / 1.5 | depth dust, reflections on the plaques |
| balanced | 4 GB of memory or 4 cores or less, or a 3G connection | 16,000 / 10,000 | up to 1.25 | depth dust |
| lite | 2 GB or 2 cores or less, data saver, software renderer, or chosen by the visitor | 6,000 | 1 | 30 fps |
| static | no WebGL, or chosen by the visitor | none | none | CSS backdrop and the mark. Three.js is never downloaded |

Screen width is not an input. The visitor's choice (footer control, stored in `localStorage` under `motion`) wins over
detection. `prefers-reduced-motion` keeps the tier and removes travel: figures swap in place, the loop stops when
nothing changes.

Measured performance has the last word. If frames stay slower than 1.45 times the target for about 50 frames, the
engine lowers the pixel ratio, then the number of particles drawn (through a shuffled index, so figures thin evenly),
then the frame rate. Steps are one-way for the visit.

## Rendering budget

- Hidden tab: the loop stops.
- Nothing moved for 4 seconds: 24 fps.
- Reduced motion and nothing changing: the loop stops and wakes on scroll, input or attribute changes.
- Context lost: the loop stops and the static backdrop takes over.

## Input

The rule is direct manipulation: what moves is tied to what the visitor is moving, by position and not by speed.

- Scroll: the figure turns with the scroll position, so it travels exactly as far as the page and returns with it.
  Scroll speed only adds a faint streak.
- Drag on a `data-grab` surface: the figure follows the finger one to one through a short spring, keeps a little
  momentum on release and eases home. The surfaces set `touch-action: pan-y`, so vertical scrolling always belongs to
  the page.
- Tap or click: one ring travels through the field from that point. A finger that is scrolling triggers nothing.
- Mouse: slight parallax, and the surface under the cursor swells and brightens. Particles are not pushed aside.
- Device tilt: opt-in through a button, with the permission prompt where the browser requires one.
- Keyboard: every drag has a button alternative (`data-turn`), and every interactive piece is a native control.

The page itself only moves vertically (`touch-action: pan-y pinch-zoom` on `main`, `overflow-x: clip` on the root).
Nothing may be wider than the viewport: a scaled full-width layer once widened the layout viewport on phones and let the
fixed header slide sideways. The route tests cannot catch that, so check `innerWidth === scrollWidth` in a phone
viewport after adding any transformed full-bleed element.

## Adding a figure

1. Write a form function in `scene/forms.ts` and add it to `makers` and to `FormName`.
2. Give it a pose in `POSES` in `scene/engine.ts`.
3. Use it with `data-form="name"` on a chapter, and describe it with `data-caption`.

## The front door take and the 404

The home page (`src/components/prototypes/percurso/`) is a different engine from the one above: a rendered film of 378
positions scrubbed by scroll and drawn by one WebGL quad in `Scroll.tsx`. Its rules:

- **The loop sleeps.** `Scroll.tsx` and `Table.tsx` draw only while something changes: scroll, pointer, zoom, a frame
  arriving or the depth lean easing. Everything else calls `wake()`. `data-idle="1"` on `.px-p` marks the rest. Measured
  in Chromium after all frames loaded: 0 `requestAnimationFrame` calls per second at rest (was about 120).
- **Frugal loading.** A first pass fetches the rests and every eighth frame (about 4.7 MB at 4 s on desktop, was
  27.8 MB). The fine pass starts on the first scroll, or after 6 s when the main thread is idle, nearest frame first.
  `saveData`, 2g/3g and `prefers-reduced-data` keep only every second frame (`data-frugal`).
- **2.5D at the rests.** When the film holds still at a rest, the frame leans with the pointer and a slow drift, using
  a depth map rendered by Blender for that exact frame (`l|p/d<id>.webp`, View Z mapped 0.45 m to 2.4 m, dilated so
  edges do not tear). `DEPTH` in `take.ts` holds each map's focus: the depth under the table's buttons, so the HTML
  buttons stay aligned while the scene around them moves. The lean is off under `prefers-reduced-motion` and during
  travel.
- **LCP.** The full-viewport poster is not an LCP candidate in Chrome, so the H1 is. Its entrance moves but never
  fades (`p-lift`): an opacity entrance delays LCP until the animation ends.

The 404 (`src/app/global-not-found.tsx`, `src/components/fora/`) reuses the same displacement shader on one generated
plate and its depth map (provenance in `docs/provenance/fora-da-planta.md`). The `<picture>` is the page; the canvas only
draws over it on a fine pointer without reduced motion, reuses the picture's decoded file and sleeps when the pointer
rests. Keep the lean at or below 0.02: above that the dilated depth shows as a second edge on the plumb bob.
