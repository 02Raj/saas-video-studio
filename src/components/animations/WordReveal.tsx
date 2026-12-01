import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION_EASING } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface WordRevealProps {
  text: string;
  fontSize?: number;
  color?: string;
  highlightWords?: string[];
  highlightColor?: string;
  delayFrames?: number;
  wordStaggerFrames?: number;
  align?: 'left' | 'center';
  maxWidth?: number;
  fontWeight?: number;
}

export const WordReveal: React.FC<WordRevealProps> = ({
  text,
  fontSize = 32,
  color = '#A1A1AA',
  highlightWords = [],
  highlightColor = '#FAFAFA',
  delayFrames = 6,
  wordStaggerFrames = 2,
  align = 'left',
  maxWidth = 960,
  fontWeight = 500,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const words = text.split(' ');
  const riseFrames = Math.round(0.32 * fps);

  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: `6px ${Math.round(fontSize * 0.28)}px`,
        maxWidth,
        fontFamily: FONT_FAMILY.body,
        fontSize,
        fontWeight,
        lineHeight: 1.4,
      }}
    >
      {words.map((word, index) => {
        const start = delayFrames + index * wordStaggerFrames;
        const progress = interpolate(frame, [start, start + riseFrames], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: MOTION_EASING.easeOutCubic,
        });
        const cleanWord = word.replace(/[.,!?]/g, '');
        const isHighlighted = highlightWords.includes(cleanWord) || highlightWords.includes(word);

        return (
          <span
            key={`${index}-${word}`}
            style={{
              display: 'inline-block',
              overflow: 'hidden',
            }}
          >
            <span
              style={{
                display: 'inline-block',
                color: isHighlighted ? highlightColor : color,
                fontWeight: isHighlighted ? 600 : fontWeight,
                translate: `0px ${interpolate(progress, [0, 1], [18, 0])}px`,
                opacity: progress,
              }}
            >
              {word}
            </span>
          </span>
        );
      })}
    </div>
  );
};
