# PROJECT AUDIT — FOR AMMA

Technical audit of the four cleaned projects in `for-amma/`, prepared from direct source inspection prior to unified integration in Google AI Studio.

> **Verification Scope:** All findings below are based on direct inspection of source, config, and asset files, plus static script verification of relative imports, `/assets/` paths, declared dependencies, and secret scanning. Production builds and dev servers were **not** executed in this workspace because `node_modules` are excluded from the repository.

---

## 1. Project-by-Project Technical Analysis

### 1.1 `Lovelanguage`
- **Purpose:** 3D particle-text botanical bloom made of 22,186 instances of *"I love you"* across 117 languages.
- **Entry Points:**
  - `Lovelanguage/index.html` → loads Google Fonts (`Cormorant Garamond`, `DM Sans`, `JetBrains Mono`, `Noto Sans JP/KR/SC/TC`) and mounts `/src/main.tsx`.
  - `Lovelanguage/src/main.tsx` → renders `<App />` (`src/App.tsx`) with `src/index.css`.
- **Important Components & Modules:**
  - `src/App.tsx` — playback state (`isPlaying`, `seekTime`, `resumeTourNonce`, `inspectorOpen`, `userOrbiting`), minimal HUD counters (`Sentences`, `Languages`), poetic quote overlay, bottom phase scrubber (`bud`, `stem`, `bloom`, `quote`).
  - `src/three/FlowerScene.tsx` — Three.js scene setup, `PerspectiveCamera`, `OrbitControls`, `EffectComposer` + `RenderPass` + `UnrealBloomPass` + `OutputPass`, software-WebGL detection (`SwiftShader|llvmpipe|softpipe|Software|Basic Render`), `webglcontextlost`/`webglcontextrestored` handling, full resource disposal on unmount.
  - `src/three/choreography.ts` — 24-second (`SEQUENCE_DURATION = 24.0`) timeline, phase timestamps (`bud: 0.0`, `stem: 1.5`, `bloom: 4.5`, `quote: 22.0`), `CatmullRomCurve3` camera position and target curves, mobile portrait distance scaling.
  - `src/three/flowerGeometry.ts` — deterministic Mulberry32 PRNG, `InstancedBufferGeometry` for 22,186 particles (1,700 stem, 1,400 leaves across 2 leaves, 520 calyx/sepals, 966 pistil/stamen core, 17,600 across 48 Fibonacci petals), computing scatter/bud/bloom positions and colors.
  - `src/three/flowerShader.ts` — `createFlowerShaderMaterial` (custom GLSL vertex + fragment shaders for per-particle fly-in swirl, petal unfurl `bloomT`, camera-facing billboarding, near/far distance fades, atlas UV sampling) and `createCoreGlowMaterial` (additive radial glow).
  - `src/three/textAtlas.ts` — renders all 117 phrases onto a single `THREE.CanvasTexture` atlas (`8 x 16` grid; `4096x2048` on hardware WebGL, `3072x1536` on software WebGL).
  - `src/components/LanguageInspector.tsx` — searchable modal dialog listing all 117 languages (`src/data/languageData.ts`).
- **Animation Engine:** Three.js `requestAnimationFrame` loop (or `setTimeout` pacing on software WebGL) driving custom GLSL shader uniforms (`uTime`, `uAssemble`, `uBloom`, `uPixelScale`) and `CatmullRomCurve3` camera interpolation.

### 1.2 `eyes`
- **Purpose:** WebGL particle reconstruction revealing a close-up two-eye crop from Amma's panoramic photo.
- **Entry Points:**
  - `eyes/index.html` → loads Google Font (`DM Sans`) and mounts `/src/main.tsx`.
  - `eyes/src/main.tsx` → renders `<App />` (`src/App.tsx`) with `src/index.css`.
- **Important Components & Modules:**
  - `src/App.tsx` — parses URL query parameters (`?t=`, `?paused=1`, `?controls=1`, `?compare=1`), handles keyboard shortcuts (`Space`, `R`, `H`, `C`), drag-and-drop image upload, missing-photo fallback UI, original crop comparison panel, and WebGL error image fallback.
  - `src/scene/EyeParticleScene.ts` — Three.js `WebGLRenderer`, dual-vortex particle cloud + spark orbits + textured photo reveal mesh, pointer parallax and ripple interaction, software-WebGL detection, `ResizeObserver`, and `dispose()` cleanup.
  - `src/scene/particleShaders.ts` — 3 GLSL shader pairs: `PARTICLE_VERTEX_SHADER` / `PARTICLE_FRAGMENT_SHADER` (stardust swirl into eye pixels + pointer ripple), `PHOTO_REVEAL_VERTEX_SHADER` / `PHOTO_REVEAL_FRAGMENT_SHADER` (eye-first radial crystallization wave + superellipse vignette), `SPARK_VERTEX_SHADER` / `SPARK_FRAGMENT_SHADER`.
  - `src/utils/eyeImageSource.ts` — loads `/assets/aistudio/Screenshot_20261215_105725_Gallery_d3ba1f85.jpg` (or uploaded file object URL) and builds cropped 2D canvas `ImageData` + preview data URL.
  - `src/utils/particleMath.ts` — calibrated `AMMA_EYE_REGION_NORM` (`x: 0.386, y: 0.5, width: 0.198, height: 0.385`), `ANIMATION_DURATION_SECONDS = 10.5`, crop clamping, frustum plane sizing, superellipse organic vignette, eye-priority delays, phase evaluation (`scattered`, `converging`, `forming`, `crystallizing`, `revealed`).
  - `src/utils/particleMath.test.ts` — `node:test` unit test suite (91 lines).
  - `src/components/PlaybackDock.tsx` — collapsible controls pill with play/pause, replay, timeline scrubber, crop adjustment sliders (`offsetX`, `offsetY`, `zoom`), compare toggle, and photo upload button.
- **Animation Engine:** Three.js `requestAnimationFrame` loop (with software WebGL pacing and `prefers-reduced-motion: reduce` support) driving custom GLSL shaders and `THREE.MathUtils.damp`.

### 1.3 `togetherr`
- **Purpose:** Scroll-choreographed three-act cinematic story pairing two photographs with a floating glass-letter transition sentence.
- **Entry Points:**
  - `togetherr/index.html` → loads Google Font (`Cormorant Garamond`) and mounts `/src/main.tsx`.
  - `togetherr/src/main.tsx` → renders `<App />` (`src/App.tsx`) with `src/index.css`.
- **Important Components & Modules:**
  - `src/App.tsx` — `460vh` scroll track (`trackRef`), damped scroll smoothing (`diff * 0.13`), auto-scroll mode (`AUTO_SCROLL_DURATION_SECONDS = 16.5`, interrupted on wheel/touchstart), desktop 3-column triptych vs. mobile single-stage act crossfade, `prefers-reduced-motion` static layout.
  - `src/utils/storyTimeline.ts` — defines `PHOTO_ONE_SRC`, `PHOTO_TWO_SRC`, `TRANSITION_SENTENCE`, `SCROLL_CUES`, `evaluateScrollStory()`, and `parseInitialScrollFromSearch()` (`?p=`, `?progress=`, `?phase=`).
  - `src/utils/particleMosaic.ts` — deterministic pixel-sampling particle mosaic (`buildParticlesFromPixels`, `computeParticleFrame`, `computePhotoCrossfade`) that coalesces face zone pixels first in monochrome ivory-silver before blooming into full color.
  - `src/components/CinematicPortrait.tsx` — dual-layer Canvas 2D particle mosaic + `<img>` crossfade, 3D tilt hover effect, floating halo specks, blur/mask/light-sweep climax styling.
  - `src/components/TransitionSentence.tsx` — frosted glass card with dynamically measured SVG perimeter stroke draw (`letterBorderDraw`), word-by-word reveal, and center-outward golden divider with shimmer glint.
  - `src/components/AmbientBackdrop.tsx` — Canvas 2D ambient dust motes and cross-screen golden flow particles.
  - `src/components/StoryControls.tsx` — floating bottom pill with Play/Pause, 3-segment chapter progress bar, and Replay.
  - `src/utils/storyTimeline.test.ts` & `src/utils/particleMosaic.test.ts` — `node:test` unit test suites.
- **Animation Engine:** Native `window.scrollY` + `requestAnimationFrame` damped interpolation, Canvas 2D particle rendering, SVG `strokeDashoffset` animation, and CSS keyframes (`gentle-shimmer`, `letter-float`).

### 1.4 `Soullss`
- **Purpose:** Interactive cosmic dual-soul experience culminating in a 3D particle heart, blooming rose, and personal letter to Amma.
- **Entry Points:**
  - `Soullss/index.html` → loads Google Fonts (`Cormorant Garamond`, `Plus Jakarta Sans`) and mounts `/src/main.tsx`.
  - `Soullss/src/main.tsx` → renders `<App />` (`src/App.tsx`) with `src/index.css`.
- **Important Components & Modules:**
  - `src/App.tsx` — manages `isMerged` and `isLetterOpen` states and animates overlays via `motion/react` (`AnimatePresence`, `motion.div`).
  - `src/components/CosmicCanvas.tsx` — 647-line Canvas 2D engine rendering twinkling starfield, nebula glow, draggable `YOU` & `ME` souls (pointer + touch), pinch/two-finger separate gesture, trail dots, 3D projected particle heart (`HeartPoint`), multi-layered particle rose (`RoseParticle`), floating petals (`FloatingPetal`), and orbiting multilingual whispers.
  - `src/components/EnvelopeCard.tsx` — post-merge quote card (*"In 7 Billion People / ...you found me."*) and animated SVG envelope button with heart seal.
  - `src/components/AmmaLetterModal.tsx` — accessible modal dialog (`Escape` close, backdrop click close) with animated paragraphs and heartfelt letter to Amma.
- **Animation Engine:** HTML5 Canvas 2D `requestAnimationFrame` loop + `motion/react` spring/ease transitions + CSS keyframes (`floatGentle`, `butterflyFlutter`, `twinkleStar`).

---

## 2. Framework & Library Dependency Comparison

| Package | `Lovelanguage` | `eyes` | `togetherr` | `Soullss` | Role / Notes |
| --- | --- | --- | --- | --- | --- |
| `react` / `react-dom` | `^19.0.1` | `^19.0.1` | `^19.0.1` | `^19.0.1` | Identical across all 4 |
| `vite` | `^8.3.0` | `^8.3.0` | `^8.3.0` | `^8.3.0` | Identical across all 4 |
| `@vitejs/plugin-react` | `^6.1.1` | `^6.1.1` | `^6.1.1` | `^6.1.1` | Identical across all 4 |
| `tailwindcss` / `@tailwindcss/vite` | `^4.3.3` | `^4.3.3` | `^4.3.3` | `^4.3.3` | Identical across all 4 |
| `typescript` | `^7.0.2` | `^7.0.2` | `^7.0.2` | `^7.0.2` | Identical across all 4 |
| `lucide-react` | `^0.546.0` | `^0.546.0` | `^0.546.0` | `^0.546.0` | Identical across all 4 |
| `motion` | `^12.23.24` | `^12.23.24` | `^12.23.24` | `^12.23.24` | Actively imported in `Soullss`; unused in others |
| `three` / `@types/three` | `^0.187.0` | `^0.187.0` | — | — | Used in `Lovelanguage` and `eyes` |
| `gsap` | `^3.15.1` | — | — | — | Declared in `Lovelanguage`, not imported in `src/` |
| `@google/genai` | `^2.4.0` | `^2.4.0` | `^2.4.0` | `^2.4.0` | AI Studio template dep; not imported in `src/` |
| `express` / `@types/express` | `^4.21.2` / `^4.17.21` | `^4.21.2` / `^4.17.21` | `^4.21.2` / `^4.17.21` | `^4.21.2` / `^4.17.21` | AI Studio template dep; not imported in `src/` |
| `dotenv`, `tsx`, `esbuild`, `autoprefixer` | Present | Present | Present | Present | AI Studio template deps; identical versions |
| `@types/node`, `@types/react`, `@types/react-dom` | `^22.14.0`, `^19.3.0` | `^22.14.0`, `^19.3.0` | `^22.14.0`, `^19.3.0` | `^22.14.0`, `^19.3.0` | Identical across all 4 |
| Lockfile | `bun.lock` | `bun.lock` | None | None | Minor lockfile inconsistency |

**Dependency Conflict Assessment:** There are **zero version conflicts** between the four projects—every shared dependency specifies the exact same semver range across all four `package.json` files.

---

## 3. Asset Inventory

All binary assets reside under `<project>/public/assets/aistudio/`:

| Project | Path | Size | SHA-256 (prefix) | Status |
| --- | --- | --- | --- | --- |
| `Lovelanguage` | `public/assets/aistudio/arpita_techai_14050924_090213438_41f50f97.mp4` | 16 MB | `41f50f97...` | Present; unreferenced in `src/` |
| `eyes` | `public/assets/aistudio/Screenshot_20261215_105725_Gallery_d3ba1f85.jpg` | 936 KB | `d3ba1f85...` | Present; actively loaded in `eyeImageSource.ts` |
| `eyes` | `public/assets/aistudio/the.cipher.stack_14050924_095703008_50317869.mp4` | 1.2 MB | `50317869...` | Present; unreferenced in `src/` (duplicate of `Soullss` copy) |
| `togetherr` | `public/assets/aistudio/IMG-20261029-WA0012_66d491ca.jpg` | 658 KB | `66d491ca...` | Present; actively loaded as `PHOTO_ONE_SRC` |
| `togetherr` | `public/assets/aistudio/IMG-20260430-WA0007_4cdc29fb.jpg` | 928 KB | `4cdc29fb...` | Present; actively loaded as `PHOTO_TWO_SRC` |
| `togetherr` | `public/assets/aistudio/pixelvault_io_14050924_095705185_e51c19a0.mp4` | 2.3 MB | `e51c19a0...` | Present; unreferenced in `src/` |
| `Soullss` | `public/assets/aistudio/the.cipher.stack_14050924_095703008_50317869.mp4` | 1.2 MB | `50317869...` | Present; unreferenced in `src/` (byte-identical to `eyes` copy) |

---

## 4. Potential Integration Conflicts (For Google AI Studio Phase)

1. **Global `html`, `body`, `#root` Overflow & Scroll Behavior Conflict:**
   - `Lovelanguage`, `eyes`, and `Soullss` set `overflow: hidden` and `height: 100%` on `html, body, #root` (and `overflow-hidden` on `<body>` in `index.html`).
   - `togetherr` depends on native vertical window scrolling (`window.scrollY`) over a `460vh` track (`overflow-x: clip`, `min-height: 100dvh`, `background-color: #090807`).
   - **Action when combining:** Scope viewport lock (`overflow: hidden`) to the active chapter container rather than `html`/`body`, or toggle `body` classes cleanly per active experience.
2. **CSS Custom Property & Utility Class Collisions:**
   - `--font-serif` is defined in both `togetherr/src/index.css` (`Cormorant Garamond`) and `Soullss/src/index.css` (`Cormorant Garamond`).
   - `.font-editorial` is defined in both `Lovelanguage` and `Soullss` with slightly different fallbacks; `.font-clean` is in `Soullss`; `.font-mono-tabular` is in `Lovelanguage`.
   - **Action when combining:** Consolidate into a single unified CSS theme/token sheet.
3. **Google Fonts Consolidation:**
   - Each `index.html` loads a subset of fonts (`Cormorant Garamond`, `DM Sans`, `JetBrains Mono`, `Plus Jakarta Sans`, `Noto Sans JP/KR/SC/TC`).
   - **Action when combining:** Merge all required font families and weights into the unified `index.html` `<head>` (important for `Lovelanguage`'s Canvas 2D multi-script text atlas).
4. **WebGL Context & GPU Memory Lifecycle:**
   - Both `Lovelanguage` (`FlowerScene.tsx`) and `eyes` (`EyeParticleScene.ts`) initialize full-viewport `THREE.WebGLRenderer` instances.
   - Both already implement cleanup in `dispose()` / `useEffect` return hooks, so mounting only the active chapter (unmounting inactive WebGL scenes) will avoid browser WebGL context limits.
5. **Root-Relative Asset Paths (`/assets/aistudio/...`):**
   - `eyes` and `togetherr` load photos from `/assets/aistudio/<filename>`.
   - **Action when combining:** Preserve `/public/assets/aistudio/` at the unified app root (or prefix with `import.meta.env.BASE_URL` if deployed to a subpath).
   - Note that `the.cipher.stack_14050924_095703008_50317869.mp4` is duplicated identically across `eyes` and `Soullss` and can be deduplicated if reference videos are consolidated later.
6. **URL Query Parameter Collisions:**
   - `eyes` reads `?t=`, `?paused=1`, `?controls=1`, `?compare=1`.
   - `togetherr` reads `?p=`, `?progress=`, `?phase=`.
   - **Action when combining:** Keep query parameters isolated per route/chapter.
7. **Reduced Motion Consistency:**
   - `eyes`, `togetherr`, and `Soullss` explicitly check `prefers-reduced-motion: reduce`; `Lovelanguage` does not currently adapt its 24s WebGL choreography for reduced motion.
8. **Environment Variables:**
   - All four `.env.example` files declare `GEMINI_API_KEY` and `APP_URL`, though none are used at runtime in the current client-only implementations.

---

## 5. Missing Files or Unresolved Issues

- **No missing source files or broken imports:** Static inspection confirmed all relative imports (`./...`), `@/...` aliases, declared package imports, and referenced `/assets/aistudio/...` images exist.
- **No leaked secrets:** No real API keys, tokens, `.env` files, or private keys exist anywhere in `for-amma/`.
- **Test runner note (`eyes` & `togetherr`):** Running `node --test` directly without a TypeScript loader fails on extensionless imports (e.g., `'./particleMath'` in `eyes/src/utils/particleMath.test.ts`). Tests require `tsx` or `bun test` once dependencies are installed (`npm install` / `bun install`).
- **Unreferenced `.mp4` assets:** Four `.mp4` files totaling ~20.7 MB exist in `public/assets/aistudio/` across the four projects and are not referenced in `src/` code. They are preserved intact here per project preservation rules; during final production packaging, verify whether they should remain in `public/` or be moved outside `dist/`.
