import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION_EASING, SPRING_PRESETS } from '../../utils/easings';

export interface AnimatedCursorProps {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  moveStartFrame: number;
  moveDurationFrames?: number;
  clickFrame?: number;
  rippleColor?: string;
}

export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  fromX,
  fromY,
  toX,
  toY,
  moveStartFrame,
  moveDurationFrames = 24,
  clickFrame,
  rippleColor = '#10B981',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const x = interpolate(frame, [moveStartFrame, moveStartFrame + moveDurationFrames], [fromX, toX], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: MOTION_EASING.easeInOutQuart,
  });

  const y = interpolate(frame, [moveStartFrame, moveStartFrame + moveDurationFrames], [fromY, toY], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: MOTION_EASING.easeInOutQuart,
  });

  const isClicking =
    clickFrame !== undefined && frame >= clickFrame && frame <= clickFrame + 14;

  const clickScale = isClicking
    ? interpolate(frame, [clickFrame!, clickFrame! + 5, clickFrame! + 14], [1, 0.82, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 1;

  const rippleProgress =
    clickFrame !== undefined && frame >= clickFrame
      ? spring({
          frame: frame - clickFrame,
          fps,
          config: SPRING_PRESETS.pop,
        })
      : 0;

  const rippleOpacity =
    clickFrame !== undefined && frame >= clickFrame
      ? interpolate(frame, [clickFrame, clickFrame + 18], [0.75, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        })
      : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        translate: `${x}px ${y}px`,
        pointerEvents: 'none',
        zIndex: 50,
      }}
    >
      {/* Click Ripple */}
      {clickFrame !== undefined && frame >= clickFrame && (
        <div
          style={{
            position: 'absolute',
            left: -24,
            top: -24,
            width: 48,
            height: 48,
            borderRadius: 999,
            border: `3px solid ${rippleColor}`,
            scale: `${interpolate(rippleProgress, [0, 1], [0.3, 1.8])}`,
            opacity: rippleOpacity,
          }}
        />
      )}

      {/* Pointer SVG (hotspot at 0,0) */}
      <svg
        width="32"
        height="36"
        viewBox="0 0 24 28"
        fill="none"
        style={{
          scale: `${clickScale}`,
          filter: 'drop-shadow(0 6px 12px rgba(0,0,0,0.55))',
        }}
      >
        <path
          d="M2.5 2L20.5 13.5L12.5 15.8L8.5 24.5L2.5 2Z"
          fill="#FAFAFA"
          stroke="#09090B"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
