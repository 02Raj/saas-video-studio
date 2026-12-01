import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { hexToRgba } from '../../utils/colors';

export interface GradientBackdropProps {
  background?: string;
  accent?: string;
  secondaryAccent?: string;
  showGrid?: boolean;
  /** Subtle focal glow position */
  glowPosition?: 'top-right' | 'center' | 'bottom-left';
  intensity?: number;
}

export const GradientBackdrop: React.FC<GradientBackdropProps> = ({
  background = '#09090B',
  accent = '#F59E0B',
  secondaryAccent = '#10B981',
  showGrid = true,
  glowPosition = 'top-right',
  intensity = 0.14,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  // Gentle deterministic drift over the scene duration
  const driftX = interpolate(frame, [0, durationInFrames], [0, 3], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const posMap = {
    'top-right': `${78 + driftX}% 18%`,
    center: `${50 + driftX * 0.5}% 46%`,
    'bottom-left': `${22 + driftX}% 82%`,
  };

  return (
    <AbsoluteFill style={{ backgroundColor: background, overflow: 'hidden' }}>
      {/* Primary subtle radial light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 68% 58% at ${posMap[glowPosition]}, ${hexToRgba(accent, intensity)} 0%, transparent 72%)`,
        }}
      />
      {/* Secondary counter-balance light */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(ellipse 52% 44% at 15% 88%, ${hexToRgba(secondaryAccent, intensity * 0.55)} 0%, transparent 70%)`,
        }}
      />
      {/* Architectural hairline grid */}
      {showGrid && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse 85% 80% at 50% 50%, black 40%, transparent 100%)',
            WebkitMaskImage:
              'radial-gradient(ellipse 85% 80% at 50% 50%, black 40%, transparent 100%)',
          }}
        />
      )}
    </AbsoluteFill>
  );
};
