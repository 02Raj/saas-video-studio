import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION_EASING } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface AnimatedHeadlineProps {
  lines: string[];
  fontSize?: number;
  lineHeight?: number;
  color?: string;
  accentColor?: string;
  /** Optional index of a line to highlight with accentColor */
  accentLineIndex?: number;
  align?: 'left' | 'center' | 'right';
  delayFrames?: number;
  staggerFrames?: number;
  maxWidth?: number;
  fontWeight?: number;
}

/**
 * Masked line-rise kinetic headline.
 * Frame 0 already renders the first line partially in motion so cuts never open blank.
 */
export const AnimatedHeadline: React.FC<AnimatedHeadlineProps> = ({
  lines,
  fontSize = 72,
  lineHeight = 1.08,
  color = '#FAFAFA',
  accentColor = '#F59E0B',
  accentLineIndex,
  align = 'left',
  delayFrames = 0,
  staggerFrames = 5,
  maxWidth = 1400,
  fontWeight = 700,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const settleFrames = Math.round(0.48 * fps);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: align === 'center' ? 'center' : align === 'right' ? 'flex-end' : 'flex-start',
        textAlign: align,
        maxWidth,
        fontFamily: FONT_FAMILY.display,
        fontWeight,
        letterSpacing: '-0.03em',
      }}
    >
      {lines.map((line, index) => {
        const lineStart = delayFrames + index * staggerFrames;
        const progress = interpolate(frame, [lineStart, lineStart + settleFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: MOTION_EASING.easeOutExpo,
        });

        const translateY = interpolate(progress, [0, 1], [fontSize * 0.65, 0]);
        const opacity = interpolate(progress, [0, 0.35, 1], [0, 0.85, 1]);

        return (
          <div
            key={`${index}-${line}`}
            style={{
              overflow: 'hidden',
              paddingBottom: 6,
            }}
          >
            <div
              style={{
                fontSize,
                lineHeight,
                color: accentLineIndex === index ? accentColor : color,
                translate: `0px ${translateY}px`,
                opacity,
                whiteSpace: 'pre-wrap',
              }}
            >
              {line}
            </div>
          </div>
        );
      })}
    </div>
  );
};
