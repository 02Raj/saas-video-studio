# Project Context — SaaS Video Studio

Read this summary before exploring the codebase.

## Architecture Summary
- **Stack**: Remotion 4 (`^4.0.250`), React 19, TypeScript 5.7, Zod, Lucide React, `@fontsource` (Inter, Plus Jakarta Sans, JetBrains Mono).
- **Layout**:
  - `src/config/`: Zod schema (`productSchema.ts`) & format presets (`formats.ts`: 16:9, 9:16, 4:5, 1:1).
  - `src/utils/`: Deterministic easings (`easings.ts`), frame timing (`timing.ts`), color helpers (`colors.ts`).
  - `src/components/animations/`: Reusable frame-deterministic motion primitives (exported via `src/components/index.ts`).
  - `src/products/<id>/`: Product config, fictional demo data, logo, and scene components.
  - `src/compositions/`: Master multi-scene compositions.
  - `src/Root.tsx` & `src/index.ts`: Composition registration and offline font loading.
  - `.agents/skills/`: Installed `remotion-dev/skills` (14 modules) and `noamdorr/saas-product-demo-video`.

## Reusable Components (`src/components/animations/`)
`GradientBackdrop`, `CameraStage`, `AnimatedHeadline`, `WordReveal`, `BrowserMockup`, `MobileMockup`, `DashboardCard`, `ComparisonCard`, `AnimatedCounter`, `AnimatedCursor`, `WhatsAppCard`, `CheckmarkBadge`, `LogoReveal`, `CallToActionScreen`.

## Available Compositions (`src/Root.tsx`)
- `TutorPeExplainer` (1920x1080, 30 FPS, 1800 frames / 60s)
- `TutorPe-Scenes/` debug folder: `TutorPe-Scene1-Hook` through `TutorPe-Scene7-CTA`

## Product Configurations
- `src/products/tutorpe/config.ts` (`tutorpeConfig`, active) + `data.ts` (`Aarav Coaching (Demo)` fictional data)
- `src/products/runmypg/config.ts` (`runmypgConfig`, starter config)

## Important Commands
- `npm run studio` — Preview compositions in Remotion Studio
- `npm run typecheck` — `tsc --noEmit`
- `npm run render:tutorpe:frames` — Render 8 QA PNG frames (50% scale)
- `npm run render:tutorpe:draft` — Render `out/tutorpe-explainer-draft.mp4` (50% scale)
- `npm run render:tutorpe` — Render `out/tutorpe-explainer.mp4` (1920x1080 H.264)
- `npm run render:tutorpe:poster` — Render `out/tutorpe-poster.png` + `out/tutorpe-poster.webp`

## Current Implementation Status
- **Complete**: Project scaffold, skills installed, 14 reusable animation primitives, TutorPe 7-scene 60s explainer, draft MP4, Full HD MP4, WebP poster, and docs (`README.md`, `docs/ARCHITECTURE.md`, `docs/VIDEO_CREATION_GUIDE.md`, `docs/TUTORPE_STORYBOARD.md`, `docs/ADDING_NEW_PRODUCT.md`).

## Known Issues & Environment Notes
- Workspace is nested inside parent Git repo at `D:/@Projects`; never modify parent `.git`.
- Remotion CLI warns about `zod` `3.25.76` vs `4.6.7`, though runtime/typecheck work cleanly.
- On Windows, Remotion headless rendering (`remotion render` / `still`) may require running outside restricted sandboxes; Remotion uses its bundled FFmpeg (`n7.1`) rather than system PATH.
- Illustrative React UI mockups are used for TutorPe; no real customer data or copyrighted audio is included (video is silent until licensed audio is added).
