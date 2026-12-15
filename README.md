# FOR AMMA

> **A cinematic, interactive digital tribute dedicated to Amma — four original creative experiences brought together into one world.**

## Project Purpose

**FOR AMMA** preserves four independently developed interactive web experiences in a clean, organized master repository prepared for inspection and future unified integration in **Google AI Studio**.

At this stage, each subproject retains its exact original source code, directory structure, configuration, and assets so nothing is lost, rewritten, or simplified prior to integration.

---

## The Four Experiences

### 1. `Lovelanguage/` — 3D Multilingual Botanical Bloom
- **Title:** *Language of Love — React · Three.js*
- **Description:** An interactive 3D WebGL rose/peony sculpted from **22,186 instanced text particles** displaying *"I love you"* across **117 languages** and scripts. A 24-second guided camera choreography transitions through four phases (`bud` → `stem` → `bloom` → `quote`) with OrbitControls override, post-processing bloom, and a searchable 117-language dataset inspector (`LanguageInspector`).
- **Core Stack:** React 19, Three.js (`InstancedBufferGeometry`, custom GLSL shaders, `OrbitControls`, `EffectComposer`, `UnrealBloomPass`), Tailwind CSS v4, Lucide React, TypeScript, Vite 8.

### 2. `eyes/` — Three.js Particle Eye Reconstruction
- **Title:** *Amma — Particle Eye Reveal*
- **Description:** A 10.5-second WebGL particle reconstruction revealing a tight two-eye crop of Amma's photograph on a solid black canvas. Orbital dust motes swirl around dual eye pivots, settle eye-first from the center outward, and crossfade into the crisp original photograph with a superellipse vignette, pointer ripple interaction, live crop adjustment, side-by-side photo comparison, and custom photo drag-and-drop.
- **Core Stack:** React 19, Three.js (custom `ShaderMaterial` vertex/fragment shaders), Tailwind CSS v4, Lucide React, TypeScript, Vite 8.

### 3. `togetherr/` — Cinematic Two-Photograph Storytelling Experience
- **Title:** *For Amma*
- **Description:** A scroll-driven three-act cinematic photo story (`460vh` scroll track with damped interpolation and hands-free auto-scroll). Act 1 reveals Amma's solo portrait via a Canvas 2D particle mosaic (`CinematicPortrait`); Act 2 darkens the backdrop, draws an animated champagne-gold SVG perimeter around a frosted glass-letter card (`TransitionSentence`), and reveals words progressively; Act 3 unveils the second photograph of Amma and her son with masked blur-to-sharp zoom-out and golden light sweep.
- **Core Stack:** React 19, HTML5 Canvas 2D, SVG + CSS animations, Tailwind CSS v4, Lucide React, TypeScript, Vite 8.

### 4. `Soullss/` — Cosmic Visual Experience & Personalized Amma Letter
- **Title:** *Two Souls — For Amma*
- **Description:** An interactive full-viewport HTML5 Canvas 2D cosmic universe featuring twinkling stars, nebula glow, and two draggable luminous souls (`YOU` and `ME`). Dragging them together merges them into a 3D projected particle heart that blooms into a multi-layered particle rose surrounded by orbiting multilingual whispers and floating petals, unlocking an interactive quote card (`EnvelopeCard`) and a personalized glassmorphism letter modal (`AmmaLetterModal`).
- **Core Stack:** React 19, HTML5 Canvas 2D, Motion (`motion/react`), Tailwind CSS v4, Lucide React, TypeScript, Vite 8.

---

## Folder Structure

```text
for-amma/
├── Lovelanguage/
│   ├── index.html
│   ├── metadata.json
│   ├── package.json
│   ├── bun.lock
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── public/
│   │   └── assets/aistudio/
│   │       └── arpita_techai_14050924_090213438_41f50f97.mp4
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── components/
│       │   └── LanguageInspector.tsx
│       ├── data/
│       │   └── languageData.ts
│       └── three/
│           ├── FlowerScene.tsx
│           ├── choreography.ts
│           ├── flowerGeometry.ts
│           ├── flowerShader.ts
│           └── textAtlas.ts
├── eyes/
│   ├── index.html
│   ├── metadata.json
│   ├── package.json
│   ├── bun.lock
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── public/
│   │   └── assets/aistudio/
│   │       ├── Screenshot_20261215_105725_Gallery_d3ba1f85.jpg
│   │       └── the.cipher.stack_14050924_095703008_50317869.mp4
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── components/
│       │   └── PlaybackDock.tsx
│       ├── scene/
│       │   ├── EyeParticleScene.ts
│       │   └── particleShaders.ts
│       └── utils/
│           ├── eyeImageSource.ts
│           ├── particleMath.ts
│           └── particleMath.test.ts
├── togetherr/
│   ├── index.html
│   ├── metadata.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── public/
│   │   └── assets/aistudio/
│   │       ├── IMG-20260430-WA0007_4cdc29fb.jpg
│   │       ├── IMG-20261029-WA0012_66d491ca.jpg
│   │       └── pixelvault_io_14050924_095705185_e51c19a0.mp4
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       ├── components/
│       │   ├── AmbientBackdrop.tsx
│       │   ├── CinematicPortrait.tsx
│       │   ├── StoryControls.tsx
│       │   └── TransitionSentence.tsx
│       └── utils/
│           ├── particleMosaic.ts
│           ├── particleMosaic.test.ts
│           ├── storyTimeline.ts
│           └── storyTimeline.test.ts
├── Soullss/
│   ├── index.html
│   ├── metadata.json
│   ├── package.json
│   ├── tsconfig.json
│   ├── vite.config.ts
│   ├── .env.example
│   ├── .gitignore
│   ├── public/
│   │   └── assets/aistudio/
│   │       └── the.cipher.stack_14050924_095703008_50317869.mp4
│   └── src/
│       ├── App.tsx
│       ├── main.tsx
│       ├── index.css
│       └── components/
│           ├── AmmaLetterModal.tsx
│           ├── CosmicCanvas.tsx
│           └── EnvelopeCard.tsx
├── .env.example
├── .gitignore
├── PROJECT_AUDIT.md
└── README.md
```

---

## Installation & Development (Per Project)

Each project is standalone and has its own `package.json`. There is intentionally no root `package.json` yet.

To install and run any individual project locally (for example `Lovelanguage`):

```bash
cd Lovelanguage
npm install   # or: bun install (lockfiles present in Lovelanguage and eyes)
npm run dev   # starts Vite dev server on port 3000 (host 0.0.0.0)
```

### Available npm Scripts (All Four Projects)

| Script | Command | Purpose |
| --- | --- | --- |
| `dev` | `vite --port=3000 --host=0.0.0.0` | Start local development server on port 3000 |
| `build` | `vite build` | Build production bundle into `dist/` |
| `preview` | `vite preview` | Preview built production bundle locally |
| `clean` | `rm -rf dist server.js` | Remove build artifacts |
| `lint` | `tsc --noEmit` | Run TypeScript type checking |

### Important Dependencies

- **UI & Build Core (all 4):** `react` (`^19.0.1`), `react-dom` (`^19.0.1`), `vite` (`^8.3.0`), `@vitejs/plugin-react` (`^6.1.1`), `tailwindcss` (`^4.3.3`), `@tailwindcss/vite` (`^4.3.3`), `lucide-react` (`^0.546.0`), `motion` (`^12.23.24`), `typescript` (`^7.0.2`).
- **3D / WebGL (`Lovelanguage`, `eyes`):** `three` (`^0.187.0`), `@types/three` (`^0.187.0`).
- **Template Packages (present in all 4 `package.json` files from AI Studio starter, unused in current `src/`):** `@google/genai` (`^2.4.0`), `express` (`^4.21.2`), `dotenv` (`^17.2.3`), `tsx` (`^4.21.0`), `esbuild` (`^0.25.0`), `autoprefixer` (`^10.4.21`), plus `gsap` (`^3.15.1`) in `Lovelanguage`.

---

## Asset Information

All binary assets live inside each project's `public/assets/aistudio/` directory:

| Project | File | Type | Size | Used in Code? |
| --- | --- | --- | --- | --- |
| `Lovelanguage` | `arpita_techai_14050924_090213438_41f50f97.mp4` | Video | 16 MB | Reference asset (not imported in `src/`) |
| `eyes` | `Screenshot_20261215_105725_Gallery_d3ba1f85.jpg` | Image | 936 KB | Yes (`src/utils/eyeImageSource.ts`) |
| `eyes` | `the.cipher.stack_14050924_095703008_50317869.mp4` | Video | 1.2 MB | Reference asset (not imported in `src/`) |
| `togetherr` | `IMG-20261029-WA0012_66d491ca.jpg` | Image | 658 KB | Yes (`PHOTO_ONE_SRC` in `src/utils/storyTimeline.ts`) |
| `togetherr` | `IMG-20260430-WA0007_4cdc29fb.jpg` | Image | 928 KB | Yes (`PHOTO_TWO_SRC` in `src/utils/storyTimeline.ts`) |
| `togetherr` | `pixelvault_io_14050924_095705185_e51c19a0.mp4` | Video | 2.3 MB | Reference asset (not imported in `src/`) |
| `Soullss` | `the.cipher.stack_14050924_095703008_50317869.mp4` | Video | 1.2 MB | Reference asset (not imported in `src/`) |

Google Fonts are loaded externally via `<link>` tags in each project's `index.html` (`Cormorant Garamond`, `DM Sans`, `JetBrains Mono`, `Plus Jakarta Sans`, and `Noto Sans` CJK variants).

---

## Environment Variables

Each project includes `.env.example` (and the repository root provides a blank `.env.example`) declaring:
- `GEMINI_API_KEY`
- `APP_URL`

Currently, none of the four applications read `GEMINI_API_KEY` or `APP_URL` directly in `src/` (they are purely client-side visual experiences). These variables come from the Google AI Studio applet template and are documented for future server/AI features.

---

## Future Integration Objective

This repository serves as the clean, verified baseline for the next development phase in **Google AI Studio**: uniting `Lovelanguage`, `eyes`, `togetherr`, and `Soullss` into a single cohesive **FOR AMMA** web application with shared navigation/chapter transitions, unified typography/CSS scoping, clean WebGL context lifecycle management, and consolidated asset serving. See [PROJECT_AUDIT.md](./PROJECT_AUDIT.md) for the full technical analysis and integration checklist.
