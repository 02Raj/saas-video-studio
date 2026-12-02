import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { FileSpreadsheet, QrCode, Tv } from 'lucide-react';
import { AnimatedHeadline, CameraStage, GradientBackdrop, WordReveal } from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE } from '../config';

const SETUP_STEPS = [
  {
    step: '01',
    title: 'Paste your menu',
    copy: 'Paste categories, dish names, and prices. Add required or optional modifiers before sharing.',
    icon: <FileSpreadsheet size={24} />,
    accent: ORDERNFLOW_PALETTE.chili,
  },
  {
    step: '02',
    title: 'Print table QR codes',
    copy: 'Generate unique QR codes per table or patio area. Rotate any token in one click anytime.',
    icon: <QrCode size={24} />,
    accent: ORDERNFLOW_PALETTE.amber,
  },
  {
    step: '03',
    title: 'Watch tickets land live',
    copy: 'Open the Kitchen Board on any laptop, tablet, or TV. Orders appear in real time with timers.',
    icon: <Tv size={24} />,
    accent: ORDERNFLOW_PALETTE.sage,
  },
];

export const Scene2Setup: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <GradientBackdrop
        background={ORDERNFLOW_PALETTE.paper}
        accent={ORDERNFLOW_PALETTE.amber}
        secondaryAccent={ORDERNFLOW_PALETTE.chili}
        glowPosition="bottom-left"
        intensity={0.09}
        showGrid={false}
      />

      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '86px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 48,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <AnimatedHeadline
              lines={['No hardware lock-in.', 'Live in minutes.']}
              fontSize={76}
              color={ORDERNFLOW_PALETTE.ink}
              accentColor={ORDERNFLOW_PALETTE.chili}
              accentLineIndex={1}
              delayFrames={0}
              staggerFrames={6}
            />
            <WordReveal
              text="Skip expensive POS terminals and per-order commissions. Run your floor from any browser."
              fontSize={26}
              color={ORDERNFLOW_PALETTE.inkSoft}
              highlightWords={['Skip', 'POS', 'terminals', 'any', 'browser.']}
              highlightColor={ORDERNFLOW_PALETTE.ink}
              delayFrames={14}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 28 }}>
            {SETUP_STEPS.map((item, idx) => {
              const p = spring({
                frame: Math.max(0, frame - (8 + idx * 12)),
                fps,
                config: { damping: 24, stiffness: 200 },
              });

              return (
                <div
                  key={item.step}
                  style={{
                    backgroundColor: ORDERNFLOW_PALETTE.ticket,
                    border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                    borderRadius: 22,
                    padding: '32px 30px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 18,
                    boxShadow: '0 14px 36px rgba(26, 22, 18, 0.08)',
                    translate: `0px ${interpolate(p, [0, 1], [26, 0])}px`,
                    opacity: interpolate(p, [0, 0.35, 1], [0.25, 0.9, 1]),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div
                      style={{
                        width: 50,
                        height: 50,
                        borderRadius: 14,
                        backgroundColor: ORDERNFLOW_PALETTE.paper,
                        border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                        color: item.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {item.icon}
                    </div>
                    <span
                      style={{
                        fontFamily: FONT_FAMILY.mono,
                        fontSize: 15,
                        fontWeight: 700,
                        color: item.accent,
                      }}
                    >
                      STEP {item.step}
                    </span>
                  </div>

                  <div
                    style={{
                      fontFamily: FONT_FAMILY.display,
                      fontSize: 28,
                      fontWeight: 700,
                      color: ORDERNFLOW_PALETTE.ink,
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {item.title}
                  </div>

                  <div
                    style={{
                      fontFamily: FONT_FAMILY.body,
                      fontSize: 19,
                      lineHeight: 1.5,
                      color: ORDERNFLOW_PALETTE.inkSoft,
                    }}
                  >
                    {item.copy}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
