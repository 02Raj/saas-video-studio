# Architecture

## Directory Structure

```text
saas-video-studio/
├── .agents/skills/               # Installed Remotion & SaaS Video Agent Skills
├── docs/                         # Architecture, storyboard, and production guides
├── out/                          # Rendered MP4s, WebP posters, and QA frames (gitignored)
├── public/
│   ├── assets/
│   │   ├── tutorpe/              # Product-specific screenshots/logos (when captured)
│   │   └── runmypg/              # Secondary product asset folder
│   ├── audio/                    # Optional licensed background music / SFX
│   └── fonts/                    # Optional custom font files
├── src/
│   ├── components/
│   │   ├── animations/           # Reusable frame-deterministic motion primitives
│   │   └── index.ts
│   ├── compositions/             # Master multi-scene compositions (e.g. TutorPeExplainer)
│   ├── config/
│   │   ├── formats.ts            # Reusable 16:9, 9:16, 4:5, and 1:1 presets
│   │   └── productSchema.ts      # Zod validation schema for product configs
│   ├── products/
│   │   ├── tutorpe/              # TutorPe config, demo data, logo, and 7 scenes
│   │   └── runmypg/              # Example secondary product config
│   ├── utils/
│   │   ├── colors.ts             # Color/alpha helpers
│   │   ├── easings.ts            # Exponential/quartic curves & spring presets
│   │   └── timing.ts             # Seconds-to-frames & font family constants
│   ├── Root.tsx                  # Registers master + per-scene debug compositions
│   └── index.ts                  # Loads @fontsource fonts & calls registerRoot()
├── .env.example
├── .gitignore
├── package.json
├── remotion.config.ts
└── tsconfig.json
```

---

## Motion Design System (`src/components/animations/`)

All components are strictly **frame-deterministic** using Remotion's `useCurrentFrame()`, `useVideoConfig()`, `interpolate()`, and `spring()`. No CSS transitions, CSS keyframe animations, or `setTimeout` timers are used.

| Component | Purpose |
|---|---|
| `GradientBackdrop` | Deep slate `#09090B` canvas with subtle drifting radial highlights and architectural grid |
| `CameraStage` | Continuous subtle zoom/pan drift and clean scene enter/exit fades |
| `AnimatedHeadline` | Masked line-by-line kinetic typography with exponential settle |
| `WordReveal` | Word-by-word masked rise with selective keyword highlighting |
| `BrowserMockup` | Desktop browser chrome (`app.tutorpe.in`) with realistic elevation |
| `MobileMockup` | Smartphone frame with status bar and notch |
| `DashboardCard` | Staggered metric/module card with icon badge |
| `ComparisonCard` | Problem vs. Solution card with numbered issue badges |
| `AnimatedCounter` | Frame-interpolated numeric/currency counter (`en-IN` formatting) |
| `AnimatedCursor` | Smooth cursor travel + click scale & ripple ring |
| `WhatsAppCard` | Safe Mode WhatsApp interface showing pre-filled message & send confirmation |
| `CheckmarkBadge` | Animated SVG stroke-dashoffset checkmark pill |
| `LogoReveal` | Brand icon + masked wordmark lockup |
| `CallToActionScreen` | End-card CTA button and website URL lockup |

---

## Reusable Output Format Presets (`src/config/formats.ts`)

- `website-landscape`: `1920x1080` (16:9)
- `instagram-reel`: `1080x1920` (9:16)
- `facebook-ad`: `1080x1350` (4:5)
- `square-social`: `1080x1080` (1:1)
