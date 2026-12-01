import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface DashboardCardProps {
  title: string;
  value?: React.ReactNode;
  subtitle?: string;
  icon?: React.ReactNode;
  accentColor?: string;
  delayFrames?: number;
  width?: number | string;
  padding?: number;
  children?: React.ReactNode;
}

export const DashboardCard: React.FC<DashboardCardProps> = ({
  title,
  value,
  subtitle,
  icon,
  accentColor = '#F59E0B',
  delayFrames = 0,
  width = '100%',
  padding = 28,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const translateY = interpolate(progress, [0, 1], [24, 0]);
  const opacity = interpolate(progress, [0, 0.35, 1], [0.25, 0.9, 1]);

  return (
    <div
      style={{
        width,
        backgroundColor: '#141418',
        border: '1px solid rgba(255, 255, 255, 0.09)',
        borderRadius: 18,
        padding,
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        translate: `0px ${translateY}px`,
        opacity,
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.35)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontFamily: FONT_FAMILY.body,
            fontSize: 18,
            fontWeight: 500,
            color: '#A1A1AA',
          }}
        >
          {title}
        </span>
        {icon && (
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 10,
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: accentColor,
            }}
          >
            {icon}
          </div>
        )}
      </div>

      {value !== undefined && (
        <div
          style={{
            fontFamily: FONT_FAMILY.display,
            fontSize: 40,
            fontWeight: 700,
            color: '#FAFAFA',
            letterSpacing: '-0.02em',
          }}
        >
          {value}
        </div>
      )}

      {subtitle && (
        <div
          style={{
            fontFamily: FONT_FAMILY.body,
            fontSize: 16,
            color: '#71717A',
          }}
        >
          {subtitle}
        </div>
      )}

      {children}
    </div>
  );
};
