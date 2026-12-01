import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface CheckmarkBadgeProps {
  label: string;
  delayFrames?: number;
  color?: string;
  textColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const CheckmarkBadge: React.FC<CheckmarkBadgeProps> = ({
  label,
  delayFrames = 0,
  color = '#10B981',
  textColor = '#FAFAFA',
  size = 'md',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.pop,
  });

  const drawProgress = interpolate(frame, [delayFrames + 2, delayFrames + 14], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const pad = size === 'lg' ? '12px 22px' : size === 'sm' ? '6px 12px' : '9px 16px';
  const fontSize = size === 'lg' ? 20 : size === 'sm' ? 14 : 16;

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 10,
        padding: pad,
        borderRadius: 999,
        backgroundColor: 'rgba(16, 185, 129, 0.14)',
        border: `1px solid rgba(16, 185, 129, 0.35)`,
        scale: `${interpolate(pop, [0, 1], [0.85, 1])}`,
        opacity: interpolate(pop, [0, 0.3, 1], [0, 0.9, 1]),
      }}
    >
      <div
        style={{
          width: fontSize + 6,
          height: fontSize + 6,
          borderRadius: 999,
          backgroundColor: color,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <svg width={fontSize - 2} height={fontSize - 2} viewBox="0 0 16 16" fill="none">
          <path
            d="M3.5 8.5L6.5 11.5L12.5 4.5"
            stroke="#09090B"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="16"
            strokeDashoffset={16 * drawProgress}
          />
        </svg>
      </div>
      <span
        style={{
          fontFamily: FONT_FAMILY.body,
          fontSize,
          fontWeight: 600,
          color: textColor,
        }}
      >
        {label}
      </span>
    </div>
  );
};
