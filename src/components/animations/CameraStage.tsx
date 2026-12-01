import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { MOTION_EASING } from '../../utils/easings';

export interface CameraStageProps {
  children: React.ReactNode;
  /** Subtle continuous scale drift from start to end of scene */
  zoomFrom?: number;
  zoomTo?: number;
  panXFrom?: number;
  panXTo?: number;
  panYFrom?: number;
  panYTo?: number;
  /** Entrance push from slightly scaled state */
  enterFrames?: number;
  /** Exit fade/push near the end of the scene */
  exitFrames?: number;
}

export const CameraStage: React.FC<CameraStageProps> = ({
  children,
  zoomFrom = 1.0,
  zoomTo = 1.025,
  panXFrom = 0,
  panXTo = 0,
  panYFrom = 0,
  panYTo = 0,
  enterFrames = 12,
  exitFrames = 8,
}) => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const scale = interpolate(frame, [0, durationInFrames], [zoomFrom, zoomTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const panX = interpolate(frame, [0, durationInFrames], [panXFrom, panXTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: MOTION_EASING.easeInOutQuart,
  });

  const panY = interpolate(frame, [0, durationInFrames], [panYFrom, panYTo], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: MOTION_EASING.easeInOutQuart,
  });

  const enterOpacity =
    enterFrames > 0
      ? interpolate(frame, [0, enterFrames], [0.75, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: MOTION_EASING.easeOutCubic,
        })
      : 1;

  const exitOpacity =
    exitFrames > 0
      ? interpolate(frame, [durationInFrames - exitFrames, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: MOTION_EASING.easeInExpo,
        })
      : 1;

  return (
    <AbsoluteFill
      style={{
        scale: `${scale}`,
        translate: `${panX}px ${panY}px`,
        opacity: Math.min(enterOpacity, exitOpacity),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
