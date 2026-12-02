import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { ArrowRight, Globe } from 'lucide-react';
import { AnimatedHeadline, CameraStage, GradientBackdrop } from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE, ordernflowConfig } from '../config';
import { OrderNFlowLogo } from '../OrderNFlowLogo';

export const Scene6CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ctaSpring = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 22, stiffness: 200 },
  });

  const urlSpring = spring({
    frame: Math.max(0, frame - 22),
    fps,
    config: { damping: 24, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop
        background={ORDERNFLOW_PALETTE.paper}
        accent={ORDERNFLOW_PALETTE.chili}
        secondaryAccent={ORDERNFLOW_PALETTE.sage}
        glowPosition="center"
        intensity={0.12}
        showGrid={false}
      />

      <CameraStage zoomFrom={1} zoomTo={1.03} enterFrames={8} exitFrames={0}>
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 30,
            padding: '0 120px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <OrderNFlowLogo size={68} />
            <span
              style={{
                fontFamily: FONT_FAMILY.display,
                fontSize: 48,
                fontWeight: 800,
                color: ORDERNFLOW_PALETTE.ink,
                letterSpacing: '-0.03em',
              }}
            >
              OrderNFlow
            </span>
          </div>

          <AnimatedHeadline
            lines={['Serve every', 'order on time.']}
            fontSize={88}
            color={ORDERNFLOW_PALETTE.ink}
            accentColor={ORDERNFLOW_PALETTE.chili}
            accentLineIndex={1}
            align="center"
            delayFrames={4}
            staggerFrames={5}
          />

          <div
            style={{
              fontFamily: FONT_FAMILY.body,
              fontSize: 25,
              color: ORDERNFLOW_PALETTE.inkSoft,
              textAlign: 'center',
              opacity: interpolate(frame, [10, 22], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            {ordernflowConfig.cta.subtext}
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 22, marginTop: 8 }}>
            <div
              style={{
                backgroundColor: ORDERNFLOW_PALETTE.chili,
                color: ORDERNFLOW_PALETTE.ticket,
                fontFamily: FONT_FAMILY.display,
                fontSize: 24,
                fontWeight: 700,
                padding: '18px 36px',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 16px 36px rgba(194, 58, 43, 0.28)',
                scale: `${interpolate(ctaSpring, [0, 1], [0.92, 1])}`,
                opacity: ctaSpring,
              }}
            >
              <span>{ordernflowConfig.cta.buttonText}</span>
              <ArrowRight size={22} strokeWidth={2.5} />
            </div>

            <div
              style={{
                backgroundColor: ORDERNFLOW_PALETTE.ticket,
                border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                color: ORDERNFLOW_PALETTE.ink,
                fontFamily: FONT_FAMILY.mono,
                fontSize: 22,
                fontWeight: 600,
                padding: '18px 30px',
                borderRadius: 14,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                boxShadow: '0 10px 28px rgba(26, 22, 18, 0.08)',
                translate: `0px ${interpolate(urlSpring, [0, 1], [14, 0])}px`,
                opacity: urlSpring,
              }}
            >
              <Globe size={20} color={ORDERNFLOW_PALETTE.sage} />
              <span>{ordernflowConfig.website}</span>
            </div>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
