import { Easing } from 'remotion';

/**
 * Deterministic motion curves aligned with editorial SaaS motion language.
 */
export const MOTION_EASING = {
  /** Fast exponential settle for headlines and UI cards */
  easeOutExpo: Easing.bezier(0.16, 1, 0.3, 1),
  /** Crisp deceleration for micro-interactions */
  easeOutCubic: Easing.bezier(0.33, 1, 0.68, 1),
  /** Smooth acceleration into a cut */
  easeInExpo: Easing.bezier(0.7, 0, 0.84, 0),
  /** Balanced ease for camera pans and zooms */
  easeInOutQuart: Easing.bezier(0.76, 0, 0.24, 1),
} as const;

export const SPRING_PRESETS = {
  /** Snappy UI card entrance without excessive bounce */
  snappy: { damping: 24, stiffness: 220, mass: 0.9 },
  /** Smooth editorial settle for large mockups */
  smooth: { damping: 30, stiffness: 140, mass: 1 },
  /** Crisp button press / checkmark pop */
  pop: { damping: 16, stiffness: 280, mass: 0.7 },
} as const;
