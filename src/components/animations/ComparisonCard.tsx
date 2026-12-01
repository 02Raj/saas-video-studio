import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface ComparisonCardProps {
  title: string;
  description: string;
  badgeText?: string;
  variant?: 'problem' | 'solution';
  icon?: React.ReactNode;
  delayFrames?: number;
}

export const ComparisonCard: React.FC<ComparisonCardProps> = ({
  title,
  description,
  badgeText,
  variant = 'problem',
  icon,
  delayFrames = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const isProblem = variant === 'problem';
  const accent = isProblem ? '#F59E0B' : '#10B981';
  const border = isProblem ? 'rgba(245, 158, 11, 0.25)' : 'rgba(16, 185, 129, 0.28)';
  const badgeBg = isProblem ? 'rgba(245, 158, 11, 0.12)' : 'rgba(16, 185, 129, 0.14)';

  return (
    <div
      style={{
        backgroundColor: '#121216',
        border: `1px solid ${border}`,
        borderRadius: 20,
        padding: '28px 30px',
        display: 'flex',
        flexDirection: 'column',
        gap: 14,
        translate: `0px ${interpolate(progress, [0, 1], [28, 0])}px`,
        opacity: interpolate(progress, [0, 0.4, 1], [0.2, 0.9, 1]),
        boxShadow: '0 18px 42px rgba(0, 0, 0, 0.4)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div
          style={{
            width: 46,
            height: 46,
            borderRadius: 12,
            backgroundColor: badgeBg,
            color: accent,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {icon}
        </div>
        {badgeText && (
          <span
            style={{
              fontFamily: FONT_FAMILY.mono,
              fontSize: 13,
              fontWeight: 600,
              color: accent,
              backgroundColor: badgeBg,
              padding: '5px 12px',
              borderRadius: 999,
            }}
          >
            {badgeText}
          </span>
        )}
      </div>

      <div
        style={{
          fontFamily: FONT_FAMILY.display,
          fontSize: 26,
          fontWeight: 700,
          color: '#FAFAFA',
          letterSpacing: '-0.02em',
        }}
      >
        {title}
      </div>

      <div
        style={{
          fontFamily: FONT_FAMILY.body,
          fontSize: 19,
          lineHeight: 1.45,
          color: '#A1A1AA',
        }}
      >
        {description}
      </div>
    </div>
  );
};
