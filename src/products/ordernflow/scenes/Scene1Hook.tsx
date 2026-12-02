import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { QrCode, ArrowRight, CheckCircle2 } from 'lucide-react';
import { AnimatedHeadline, CameraStage, GradientBackdrop, WordReveal } from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE } from '../config';
import { OrderNFlowLogo } from '../OrderNFlowLogo';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 24, stiffness: 180 },
  });

  const metricPop = (delay: number) =>
    spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 22, stiffness: 200 },
    });

  return (
    <AbsoluteFill>
      <GradientBackdrop
        background={ORDERNFLOW_PALETTE.paper}
        accent={ORDERNFLOW_PALETTE.chili}
        secondaryAccent={ORDERNFLOW_PALETTE.sage}
        glowPosition="top-right"
        intensity={0.1}
        showGrid={false}
      />

      <CameraStage zoomFrom={1} zoomTo={1.025} enterFrames={0} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '86px 104px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 64,
          }}
        >
          {/* Left: Brand + Editorial Serif/Display Hook */}
          <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 26 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
              <OrderNFlowLogo size={52} />
              <span
                style={{
                  fontFamily: FONT_FAMILY.display,
                  fontSize: 28,
                  fontWeight: 700,
                  color: ORDERNFLOW_PALETTE.ink,
                  letterSpacing: '-0.02em',
                }}
              >
                OrderNFlow
              </span>
            </div>

            <AnimatedHeadline
              lines={['Serve every', 'order on time.']}
              fontSize={92}
              lineHeight={1.02}
              color={ORDERNFLOW_PALETTE.ink}
              accentColor={ORDERNFLOW_PALETTE.chili}
              accentLineIndex={1}
              delayFrames={0}
              staggerFrames={6}
            />

            <WordReveal
              text="QR on the table → ticket on the kitchen screen. Browser POS built for independent cafés & restaurants."
              fontSize={27}
              color={ORDERNFLOW_PALETTE.inkSoft}
              highlightWords={['QR', 'kitchen', 'screen.', 'Browser', 'POS']}
              highlightColor={ORDERNFLOW_PALETTE.ink}
              delayFrames={16}
            />

            {/* Hero Metrics Strip */}
            <div style={{ display: 'flex', gap: 18, marginTop: 8 }}>
              {[
                { val: '45 Days', label: 'Free trial, no card', delay: 24 },
                { val: '$0', label: 'Proprietary hardware', delay: 30 },
                { val: '0%', label: 'Order commission', delay: 36 },
              ].map((m) => {
                const p = metricPop(m.delay);
                return (
                  <div
                    key={m.val}
                    style={{
                      backgroundColor: ORDERNFLOW_PALETTE.ticket,
                      border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                      borderRadius: 16,
                      padding: '16px 22px',
                      boxShadow: '0 8px 24px rgba(26, 22, 18, 0.06)',
                      translate: `0px ${interpolate(p, [0, 1], [16, 0])}px`,
                      opacity: interpolate(p, [0, 0.3, 1], [0.2, 0.9, 1]),
                    }}
                  >
                    <div
                      style={{
                        fontFamily: FONT_FAMILY.display,
                        fontSize: 26,
                        fontWeight: 800,
                        color: ORDERNFLOW_PALETTE.chili,
                      }}
                    >
                      {m.val}
                    </div>
                    <div
                      style={{
                        fontFamily: FONT_FAMILY.body,
                        fontSize: 14,
                        color: ORDERNFLOW_PALETTE.inkSoft,
                        marginTop: 2,
                      }}
                    >
                      {m.label}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: Visual Ticket Flow Card (QR -> Kitchen) */}
          <div
            style={{
              flex: 0.85,
              backgroundColor: ORDERNFLOW_PALETTE.ticket,
              border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
              borderRadius: 24,
              padding: 34,
              boxShadow: '0 24px 60px rgba(26, 22, 18, 0.12)',
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
              translate: `0px ${interpolate(cardSpring, [0, 1], [24, 0])}px`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span
                style={{
                  fontFamily: FONT_FAMILY.mono,
                  fontSize: 13,
                  fontWeight: 600,
                  color: ORDERNFLOW_PALETTE.chili,
                  backgroundColor: 'rgba(194, 58, 43, 0.1)',
                  padding: '6px 12px',
                  borderRadius: 999,
                }}
              >
                LIVE FLOW • HARBOUR &amp; RYE
              </span>
              <span style={{ fontFamily: FONT_FAMILY.mono, fontSize: 13, color: ORDERNFLOW_PALETTE.inkSoft }}>
                NO APP DOWNLOAD
              </span>
            </div>

            {/* Step A: Table QR */}
            <div
              style={{
                backgroundColor: ORDERNFLOW_PALETTE.paper,
                border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                borderRadius: 16,
                padding: '20px 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 18,
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 14,
                  backgroundColor: ORDERNFLOW_PALETTE.ink,
                  color: ORDERNFLOW_PALETTE.ticket,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <QrCode size={28} />
              </div>
              <div>
                <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 20, fontWeight: 700, color: ORDERNFLOW_PALETTE.ink }}>
                  Table 07 Scans QR
                </div>
                <div style={{ fontFamily: FONT_FAMILY.body, fontSize: 15, color: ORDERNFLOW_PALETTE.inkSoft }}>
                  Customizes Flat White &amp; Sourdough
                </div>
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'center', color: ORDERNFLOW_PALETTE.chili }}>
              <ArrowRight size={24} style={{ transform: 'rotate(90deg)' }} />
            </div>

            {/* Step B: Kitchen Ticket */}
            <div
              style={{
                backgroundColor: ORDERNFLOW_PALETTE.board,
                borderRadius: 16,
                padding: '22px 24px',
                color: ORDERNFLOW_PALETTE.ticket,
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontFamily: FONT_FAMILY.mono, fontSize: 16, fontWeight: 700 }}>
                  TICKET #104 • TABLE 07
                </span>
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontFamily: FONT_FAMILY.mono,
                    fontSize: 12,
                    fontWeight: 700,
                    color: '#A7F3D0',
                    backgroundColor: 'rgba(47, 93, 74, 0.5)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  <CheckCircle2 size={13} />
                  LIVE IN KITCHEN
                </span>
              </div>
              <div style={{ fontFamily: FONT_FAMILY.body, fontSize: 15, color: '#D6CFC5' }}>
                1× Flat White (Oat Milk) • 1× Avocado Sourdough
              </div>
            </div>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
