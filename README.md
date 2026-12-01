# SaaS Video Studio

A reusable, code-first SaaS product video studio built with **Remotion**, **React**, **TypeScript**, **Zod**, and **AI Agent Skills**. Designed to generate deterministic, studio-quality product explainers, feature announcements, and social reels locally on Windows—without manual timeline editing or cloud rendering fees.

---

## Prerequisites & Verified Environment

- **Node.js**: v20+ (verified on `v20.19.6`)
- **npm**: v10+ (verified on `10.8.2`)
- **Python**: 3.11+ (optional, for beat detection / contact sheet scripts in the `saas-product-demo-video` skill)
- **FFmpeg**: Remotion bundles its own FFmpeg/FFprobe binaries automatically during rendering; no separate system-wide FFmpeg installation is required for standard local renders.
- **Chrome Headless Shell**: Managed by Remotion (`npx remotion browser ensure`).

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Ensure Remotion's local headless browser is downloaded
npx remotion browser ensure

# 3. Launch Remotion Studio to preview every scene and the full composition
npm run studio
```

---

## Available Scripts

| Script | Description |
|---|---|
| `npm run studio` (or `npm run dev`) | Start Remotion Studio locally to preview `TutorPeExplainer` and all 7 individual scene compositions |
| `npm run typecheck` | Run strict TypeScript type checking (`tsc --noEmit`) |
| `npm run compositions` | List all registered Remotion compositions |
| `npm run render:tutorpe:draft` | Render a fast 960x540 draft (`out/tutorpe-explainer-draft.mp4`) |
| `npm run render:tutorpe` | Render the final 1920x1080 30 FPS H.264 MP4 (`out/tutorpe-explainer.mp4`) |
| `npm run render:tutorpe:poster` | Render the WebP poster thumbnail (`out/tutorpe-poster.webp`) |
| `npm run render:tutorpe:frames` | Render representative QA PNG frames into `out/qa-frames/` |
| `npm run render:all:tutorpe` | Run `typecheck`, draft render, Full HD render, and poster render |

---

## Installed AI Agent Skills

The following skills are installed in `.agents/skills/` for Antigravity, Codex, and compatible coding agents:

- **`remotion-dev/skills`** (`remotion-best-practices`, `remotion-markup`, `remotion-render`, `remotion-studio`, `remotion-create`, `remotion-interactivity`, `remotion-captions`, `remotion-maps`, `remotion-elements`, `remotion-docs`, `remotion-saas`, `remotion-license`, `remotion-upgrade`, `remotion-multimedia`)
- **`noamdorr/saas-product-demo-video`** (SaaS product demo workflow, creative direction, beat sync, and render QA)

---

## Optional Future AI Integration (RapidRouter)

The core video creation and rendering workflow uses your authenticated coding agent (Antigravity / Codex) and renders 100% locally with **zero external LLM API calls**.

If you choose to integrate **RapidRouter** in the future for automated script or storyboard generation:
1. Copy `.env.example` to `.env`.
2. Add `RAPIDROUTER_API_KEY`, `RAPIDROUTER_BASE_URL`, and `RAPIDROUTER_MODEL`.
3. Never expose secrets in `src/` frontend Remotion components; only read `.env` inside server/Node CLI scripts under `scripts/`.

---

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Video Creation Guide](docs/VIDEO_CREATION_GUIDE.md)
- [TutorPe Storyboard](docs/TUTORPE_STORYBOARD.md)
- [Adding a New Product](docs/ADDING_NEW_PRODUCT.md)
