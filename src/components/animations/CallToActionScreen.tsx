import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArrowRight, Globe } from 'lucide-react';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';
import { AnimatedHeadline } from './AnimatedHeadline';
import { LogoReveal } from './LogoReveal';

export interface CallToActionScreenProps {
  logo: React.ReactNode;
  productName: string;
  headlineLines: string[];
  buttonText: string;
  website: string;
  subtext?: string;
  accentColor?: string;
}

export const CallToActionScreen: React.FC<CallToActionScreenProps> = ({
  logo,
  productName,
  headlineLines,
  buttonText,
  website,
  subtext,
  accentColor = '#F59E0B',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const urlSpring = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: SPRING_PRESETS.smooth,
  });

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 34,
        padding: '0 120px',
      }}
    >
      <LogoReveal logo={logo} name={productName} accentColor={accentColor} delayFrames={0} size="md" />

      <AnimatedHeadline
        lines={headlineLines}
        fontSize={86}
        align="center"
        delayFrames={6}
        staggerFrames={5}
        accentColor={accentColor}
      />

      {subtext && (
        <div
          style={{
            fontFamily: FONT_FAMILY.body,
            fontSize: 26,
            color: '#A1A1AA',
            textAlign: 'center',
            opacity: interpolate(frame, [14, 26], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {subtext}
        </div>
      )}

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          marginTop: 8,
        }}
      >
        <div
          style={{
            backgroundColor: accentColor,
            color: '#09090B',
            fontFamily: FONT_FAMILY.display,
            fontSize: 24,
            fontWeight: 700,
            padding: '18px 36px',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            boxShadow: '0 16px 40px rgba(245, 158, 11, 0.25)',
            scale: `${interpolate(ctaSpring, [0, 1], [0.9, 1])}`,
            opacity: ctaSpring,
          }}
        >
          <span>{buttonText}</span>
          <ArrowRight size={22} strokeWidth={2.5} />
        </div>

        <div
          style={{
            backgroundColor: '#141418',
            border: '1px solid rgba(255, 255, 255, 0.14)',
            color: '#FAFAFA',
            fontFamily: FONT_FAMILY.mono,
            fontSize: 22,
            fontWeight: 600,
            padding: '18px 30px',
            borderRadius: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            translate: `0px ${interpolate(urlSpring, [0, 1], [16, 0])}px`,
            opacity: urlSpring,
          }}
        >
          <Globe size={20} color="#10B981" />
          <span>{website}</span>
        </div>
      </div>
    </div>
  );
};
