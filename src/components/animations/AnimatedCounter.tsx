import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION_EASING } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface AnimatedCounterProps {
  from?: number;
  to: number;
  prefix?: string;
  suffix?: string;
  delayFrames?: number;
  durationFrames?: number;
  fontSize?: number;
  color?: string;
  formatIndian?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  from = 0,
  to,
  prefix = '',
  suffix = '',
  delayFrames = 4,
  durationFrames,
  fontSize = 42,
  color = '#FAFAFA',
  formatIndian = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const dur = durationFrames ?? Math.round(1.1 * fps);

  const value = Math.round(
    interpolate(frame, [delayFrames, delayFrames + dur], [from, to], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: MOTION_EASING.easeOutExpo,
    })
  );

  const formatted = formatIndian
    ? value.toLocaleString('en-IN')
    : value.toLocaleString('en-US');

  return (
    <span
      style={{
        fontFamily: FONT_FAMILY.display,
        fontSize,
        fontWeight: 700,
        color,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.02em',
      }}
    >
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
};
