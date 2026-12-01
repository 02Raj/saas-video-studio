import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface BrowserMockupProps {
  url?: string;
  children: React.ReactNode;
  width?: number;
  height?: number;
  delayFrames?: number;
  surfaceColor?: string;
  borderColor?: string;
  /** Optional subtle vertical reveal from frame 0 */
  animateEntrance?: boolean;
}

export const BrowserMockup: React.FC<BrowserMockupProps> = ({
  url = 'app.tutorpe.in',
  children,
  width = 1360,
  height = 760,
  delayFrames = 0,
  surfaceColor = '#111114',
  borderColor = 'rgba(255, 255, 255, 0.1)',
  animateEntrance = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animateEntrance
    ? spring({
        frame: Math.max(0, frame - delayFrames),
        fps,
        config: SPRING_PRESETS.smooth,
      })
    : 1;

  const translateY = interpolate(progress, [0, 1], [44, 0]);
  const scale = interpolate(progress, [0, 1], [0.96, 1]);
  const opacity = interpolate(progress, [0, 0.4, 1], [0.3, 0.9, 1]);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 20,
        backgroundColor: surfaceColor,
        border: `1px solid ${borderColor}`,
        boxShadow:
          '0 32px 80px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.04) inset',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        translate: `0px ${translateY}px`,
        scale: `${scale}`,
        opacity,
      }}
    >
      {/* Browser Top Chrome */}
      <div
        style={{
          height: 52,
          padding: '0 20px',
          backgroundColor: '#18181B',
          borderBottom: `1px solid ${borderColor}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: '#EF4444' }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: '#F59E0B' }} />
          <span style={{ width: 12, height: 12, borderRadius: 999, backgroundColor: '#10B981' }} />
        </div>

        <div
          style={{
            backgroundColor: '#09090B',
            border: '1px solid rgba(255, 255, 255, 0.08)',
            borderRadius: 8,
            padding: '6px 28px',
            color: '#A1A1AA',
            fontFamily: FONT_FAMILY.mono,
            fontSize: 15,
            letterSpacing: '0.01em',
          }}
        >
          https://{url}
        </div>

        <div style={{ width: 52 }} />
      </div>

      {/* Viewport */}
      <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>{children}</div>
    </div>
  );
};
