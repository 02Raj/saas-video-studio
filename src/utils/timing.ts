export interface SceneTiming {
  id: string;
  title: string;
  startSec: number;
  endSec: number;
}

export function secToFrames(seconds: number, fps: number): number {
  return Math.round(seconds * fps);
}

export function getSceneFrames(scene: SceneTiming, fps: number) {
  const from = secToFrames(scene.startSec, fps);
  const end = secToFrames(scene.endSec, fps);
  return {
    from,
    durationInFrames: Math.max(1, end - from),
  };
}

export const FONT_FAMILY = {
  display: "'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif",
  body: "'Inter', system-ui, -apple-system, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
} as const;
