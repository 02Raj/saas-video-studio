# Video Creation & Rendering Guide

## 1. Previewing Locally in Remotion Studio

Run:
```bash
npm run studio
```
In Remotion Studio, you can:
- Preview the full 60-second `TutorPeExplainer` composition.
- Inspect any individual scene under the `TutorPe-Scenes` folder (`TutorPe-Scene1-Hook` through `TutorPe-Scene7-CTA`).
- Scrub frame-by-frame to verify cursor targets, typography, and transitions.

---

## 2. Replacing Illustrative Mockups with Real Screenshots

Currently, `Scene3Intro`, `Scene4FeeManagement`, and `Scene5WhatsApp` render clean, high-resolution React UI mockups using strictly fictional demo data (`src/products/tutorpe/data.ts`).

To swap in real product screenshots:
1. Capture clean screenshots (using demo/non-customer data) and save them to `public/assets/tutorpe/`.
2. Add the filenames to `screenshots` in `src/products/tutorpe/config.ts`.
3. Render `<Img src={staticFile('assets/tutorpe/dashboard.png')} />` inside `<BrowserMockup>` or `<MobileMockup>`.

---

## 3. Adding Licensed Audio (Optional)

The initial render is silent to avoid using unlicensed audio. To add a licensed soundtrack:
1. Place an `.mp3` or `.wav` file in `public/audio/tutorpe-theme.mp3`.
2. Install `@remotion/media` if not already installed, and render `<Audio src={staticFile('audio/tutorpe-theme.mp3')} volume={0.35} />` inside `src/compositions/TutorPeExplainer.tsx`.
3. Optionally adjust `TUTORPE_SCENES` start/end timestamps in `src/products/tutorpe/data.ts` to lock cuts to musical beats.

---

## 4. Rendering & Quality Assurance

Always run typechecking and a draft render before rendering Full HD:

```bash
# Typecheck
npm run typecheck

# Render representative QA stills (50% scale)
npm run render:tutorpe:frames

# Render fast draft MP4
npm run render:tutorpe:draft

# Render final 1920x1080 H.264 MP4 + WebP poster
npm run render:tutorpe
npm run render:tutorpe:poster
```

---

## 5. Troubleshooting

- **Headless browser not found**: Run `npx remotion browser ensure` to download Remotion's Chrome Headless Shell.
- **Fonts look generic**: Ensure `@fontsource/*` CSS imports remain at the top of `src/index.ts`.
- **Zod version warning**: Remotion 4.0.250 recommends `zod@4.6.7`; our `productSchema.ts` is compatible with Zod 3.x and 4.x.
