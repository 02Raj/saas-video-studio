import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface LogoRevealProps {
  logo: React.ReactNode;
  name: string;
  tagline?: string;
  accentColor?: string;
  delayFrames?: number;
  size?: 'md' | 'lg';
}

export const LogoReveal: React.FC<LogoRevealProps> = ({
  logo,
  name,
  tagline,
  accentColor = '#F59E0B',
  delayFrames = 0,
  size = 'lg',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const iconSpring = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const textSpring = spring({
    frame: Math.max(0, frame - (delayFrames + 5)),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  const isLg = size === 'lg';

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: isLg ? 20 : 12,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: isLg ? 20 : 14,
        }}
      >
        <div
          style={{
            scale: `${interpolate(iconSpring, [0, 1], [0.75, 1])}`,
            opacity: interpolate(iconSpring, [0, 0.4, 1], [0.3, 0.95, 1]),
          }}
        >
          {logo}
        </div>
        <div style={{ overflow: 'hidden' }}>
          <div
            style={{
              fontFamily: FONT_FAMILY.display,
              fontSize: isLg ? 68 : 44,
              fontWeight: 800,
              color: '#FAFAFA',
              letterSpacing: '-0.03em',
              translate: `0px ${interpolate(textSpring, [0, 1], [48, 0])}px`,
              opacity: textSpring,
            }}
          >
            {name}
          </div>
        </div>
      </div>

      {tagline && (
        <div
          style={{
            fontFamily: FONT_FAMILY.body,
            fontSize: isLg ? 24 : 18,
            fontWeight: 500,
            color: accentColor,
            letterSpacing: '0.02em',
            opacity: interpolate(frame, [delayFrames + 10, delayFrames + 22], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {tagline}
        </div>
      )}
    </div>
  );
};
