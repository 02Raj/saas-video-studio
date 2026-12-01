# Adding a New SaaS Product (Using Antigravity or Codex)

Because all motion primitives, format presets, and configuration schemas are decoupled from TutorPe, adding a new product (e.g., **RunMyPG**) takes 4 clean steps.

---

## Step 1: Create the Product Configuration

Create `src/products/<product-id>/config.ts` and validate it with `validateProductConfig()` from `src/config/productSchema.ts`.

See [src/products/runmypg/config.ts](../src/products/runmypg/config.ts) as a working starter example.

## Step 2: Add Demo Data & Brand Logo

Create:
- `src/products/<product-id>/data.ts` — Scene timings (`SceneTiming[]`) and strictly fictional demonstration data.
- `src/products/<product-id>/<Product>Logo.tsx` — Vector logo component or `<Img src={staticFile(...)} />`.

## Step 3: Build Product Scenes

Create `src/products/<product-id>/scenes/Scene1*.tsx` ... `SceneN*.tsx` using the shared components from `src/components/`:
- `GradientBackdrop`, `CameraStage`, `AnimatedHeadline`, `WordReveal`
- `BrowserMockup`, `MobileMockup`, `DashboardCard`, `ComparisonCard`
- `AnimatedCounter`, `AnimatedCursor`, `CheckmarkBadge`, `LogoReveal`, `CallToActionScreen`

## Step 4: Register Composition & Scripts

1. Create `src/compositions/<Product>Explainer.tsx` mapping `SceneTiming` entries to `<Sequence>` blocks.
2. Register the master composition and per-scene debug compositions in `src/Root.tsx` (using `VIDEO_FORMATS` for `16:9`, `9:16`, `4:5`, or `1:1`).
3. Add render scripts in `package.json`:
   ```json
   "render:runmypg": "remotion render src/index.ts RunMyPGExplainer out/runmypg-explainer.mp4 --codec=h264 --crf=18 --pixel-format=yuv420p"
   ```

---

## Example Prompt for Antigravity or Codex

> "Using the `saas-product-demo-video` and `remotion-markup` skills in `.agents/skills/`, create a 45-second 16:9 explainer video for `runmypg` using `src/products/runmypg/config.ts` and the reusable components in `src/components/animations/`. Register `RunMyPGExplainer` in `src/Root.tsx`, run `npm run typecheck`, render QA frames to inspect, and then render `out/runmypg-explainer.mp4`."
