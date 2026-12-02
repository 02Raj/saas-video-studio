import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BarChart3, Building2, Globe, Smartphone } from 'lucide-react';
import { AnimatedHeadline, CameraStage, GradientBackdrop, WordReveal } from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE } from '../config';

const GLOBAL_CARDS = [
  {
    eyebrow: 'FLOOR STAFF',
    title: 'Waiter & Counter Mode',
    copy: 'Ring up table or pickup orders from any phone into the exact same kitchen queue.',
    icon: <Smartphone size={22} />,
    accent: ORDERNFLOW_PALETTE.chili,
  },
  {
    eyebrow: 'MULTI-BRANCH',
    title: 'Switch Locations Instantly',
    copy: 'Manage one café or multiple branches with role-scoped owner, floor, and kitchen logins.',
    icon: <Building2 size={22} />,
    accent: ORDERNFLOW_PALETTE.amber,
  },
  {
    eyebrow: 'GLOBAL TAX & CURRENCY',
    title: 'VAT, GST & US Tax Ready',
    copy: 'Configure inclusive or exclusive tax rules and local currency formatting in seconds.',
    icon: <Globe size={22} />,
    accent: ORDERNFLOW_PALETTE.sage,
  },
  {
    eyebrow: 'LIVE ANALYTICS',
    title: 'Know Your Rush Hours',
    copy: 'Track ticket counts, average order value, top dishes, and export CSV summaries anytime.',
    icon: <BarChart3 size={22} />,
    accent: ORDERNFLOW_PALETTE.ink,
  },
];

export const Scene5TeamGlobal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill>
      <GradientBackdrop
        background={ORDERNFLOW_PALETTE.paper}
        accent={ORDERNFLOW_PALETTE.sage}
        secondaryAccent={ORDERNFLOW_PALETTE.chili}
        glowPosition="top-right"
        intensity={0.09}
        showGrid={false}
      />

      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '78px 104px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 44,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <AnimatedHeadline
              lines={['One browser POS.', 'Built for teams worldwide.']}
              fontSize={68}
              color={ORDERNFLOW_PALETTE.ink}
              accentColor={ORDERNFLOW_PALETTE.sage}
              accentLineIndex={1}
              delayFrames={0}
              staggerFrames={5}
            />
            <WordReveal
              text="From coffee shops and food trucks to multi-branch bistros — keep your current payment setup."
              fontSize={25}
              color={ORDERNFLOW_PALETTE.inkSoft}
              highlightWords={['coffee', 'shops', 'food', 'trucks', 'multi-branch']}
              highlightColor={ORDERNFLOW_PALETTE.ink}
              delayFrames={12}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 26 }}>
            {GLOBAL_CARDS.map((card, idx) => {
              const p = spring({
                frame: Math.max(0, frame - (6 + idx * 9)),
                fps,
                config: { damping: 24, stiffness: 200 },
              });

              return (
                <div
                  key={card.title}
                  style={{
                    backgroundColor: ORDERNFLOW_PALETTE.ticket,
                    border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                    borderRadius: 20,
                    padding: '28px 30px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 12,
                    boxShadow: '0 12px 32px rgba(26, 22, 18, 0.07)',
                    translate: `0px ${interpolate(p, [0, 1], [22, 0])}px`,
                    opacity: interpolate(p, [0, 0.35, 1], [0.25, 0.9, 1]),
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span
                      style={{
                        fontFamily: FONT_FAMILY.mono,
                        fontSize: 13,
                        fontWeight: 700,
                        color: card.accent,
                      }}
                    >
                      {card.eyebrow}
                    </span>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: 12,
                        backgroundColor: ORDERNFLOW_PALETTE.paper,
                        border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                        color: card.accent,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      {card.icon}
                    </div>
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
                    {card.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY.body,
                      fontSize: 19,
                      lineHeight: 1.45,
                      color: ORDERNFLOW_PALETTE.inkSoft,
                    }}
                  >
                    {card.copy}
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
