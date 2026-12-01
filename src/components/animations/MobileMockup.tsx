import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface MobileMockupProps {
  children: React.ReactNode;
  width?: number;
  height?: number;
  delayFrames?: number;
  timeText?: string;
}

export const MobileMockup: React.FC<MobileMockupProps> = ({
  children,
  width = 410,
  height = 800,
  delayFrames = 0,
  timeText = '9:41',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const translateY = interpolate(progress, [0, 1], [36, 0]);
  const scale = interpolate(progress, [0, 1], [0.96, 1]);

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 44,
        backgroundColor: '#121215',
        border: '3px solid rgba(255, 255, 255, 0.14)',
        boxShadow: '0 36px 80px rgba(0,0,0,0.72), 0 0 0 1px rgba(255,255,255,0.05)',
        padding: 12,
        display: 'flex',
        flexDirection: 'column',
        translate: `0px ${translateY}px`,
        scale: `${scale}`,
      }}
    >
      <div
        style={{
          flex: 1,
          borderRadius: 34,
          backgroundColor: '#09090B',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
        }}
      >
        {/* Status bar */}
        <div
          style={{
            height: 40,
            padding: '0 22px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontFamily: FONT_FAMILY.body,
            fontSize: 13,
            fontWeight: 600,
            color: '#FAFAFA',
            flexShrink: 0,
          }}
        >
          <span>{timeText}</span>
          <div
            style={{
              width: 88,
              height: 22,
              borderRadius: 999,
              backgroundColor: '#000000',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
          />
          <span style={{ fontSize: 12, color: '#A1A1AA' }}>5G</span>
        </div>

        {/* Screen content */}
        <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>{children}</div>
      </div>
    </div>
  );
};
