import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Check, Plus, ShoppingBag, Smartphone } from 'lucide-react';
import {
  AnimatedCursor,
  AnimatedHeadline,
  CameraStage,
  GradientBackdrop,
  MobileMockup,
  WordReveal,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE } from '../config';
import { DEMO_GUEST_ITEMS, DEMO_VENUE_NAME } from '../data';

export const Scene3GuestQR: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sendClickFrame = 150;
  const isSent = frame >= sendClickFrame;

  const sentBadge = spring({
    frame: Math.max(0, frame - sendClickFrame),
    fps,
    config: { damping: 18, stiffness: 260 },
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

      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '72px 104px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 60,
          }}
        >
          {/* Left: Story & Benefits */}
          <div style={{ flex: 1.1, display: 'flex', flexDirection: 'column', gap: 24 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                alignSelf: 'flex-start',
                padding: '7px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(194, 58, 43, 0.1)',
                border: '1px solid rgba(194, 58, 43, 0.25)',
                color: ORDERNFLOW_PALETTE.chili,
                fontFamily: FONT_FAMILY.mono,
                fontSize: 13,
                fontWeight: 700,
              }}
            >
              <Smartphone size={15} />
              <span>GUEST QR MENU • ZERO APP INSTALL</span>
            </div>

            <AnimatedHeadline
              lines={['Guests scan &', 'order in seconds.']}
              fontSize={76}
              color={ORDERNFLOW_PALETTE.ink}
              accentColor={ORDERNFLOW_PALETTE.chili}
              accentLineIndex={1}
              delayFrames={0}
              staggerFrames={6}
            />

            <WordReveal
              text="Works in any smartphone browser with custom modifiers, allergy notes, and instant table checkout."
              fontSize={25}
              color={ORDERNFLOW_PALETTE.inkSoft}
              highlightWords={['smartphone', 'browser', 'modifiers,', 'instant']}
              highlightColor={ORDERNFLOW_PALETTE.ink}
              delayFrames={14}
            />

            <div
              style={{
                marginTop: 8,
                backgroundColor: ORDERNFLOW_PALETTE.ticket,
                border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                borderRadius: 18,
                padding: '22px 26px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 10px 28px rgba(26, 22, 18, 0.06)',
              }}
            >
              <div>
                <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 20, fontWeight: 700, color: ORDERNFLOW_PALETTE.ink }}>
                  Table 07 • {DEMO_VENUE_NAME}
                </div>
                <div style={{ fontFamily: FONT_FAMILY.body, fontSize: 15, color: ORDERNFLOW_PALETTE.inkSoft }}>
                  Dine-in &amp; Pickup links synced to one queue
                </div>
              </div>
              <span
                style={{
                  fontFamily: FONT_FAMILY.mono,
                  fontSize: 13,
                  fontWeight: 700,
                  color: ORDERNFLOW_PALETTE.sage,
                  backgroundColor: 'rgba(47, 93, 74, 0.12)',
                  padding: '6px 12px',
                  borderRadius: 999,
                }}
              >
                $22.25 TOTAL
              </span>
            </div>
          </div>

          {/* Right: Mobile Guest Menu Mockup + Cursor */}
          <div style={{ flex: 0.78, display: 'flex', justifyContent: 'center', position: 'relative' }}>
            <MobileMockup width={420} height={820} delayFrames={0}>
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: ORDERNFLOW_PALETTE.paper,
                  padding: '20px 18px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  position: 'relative',
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {/* Venue Header */}
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      paddingBottom: 12,
                      borderBottom: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                    }}
                  >
                    <div>
                      <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 19, fontWeight: 800, color: ORDERNFLOW_PALETTE.ink }}>
                        Harbour &amp; Rye
                      </div>
                      <div style={{ fontFamily: FONT_FAMILY.mono, fontSize: 12, color: ORDERNFLOW_PALETTE.chili }}>
                        TABLE 07 • QR MENU
                      </div>
                    </div>
                    <ShoppingBag size={20} color={ORDERNFLOW_PALETTE.ink} />
                  </div>

                  {/* Menu Items */}
                  {DEMO_GUEST_ITEMS.map((item, idx) => {
                    const itemSpring = spring({
                      frame: Math.max(0, frame - (12 + idx * 14)),
                      fps,
                      config: { damping: 24, stiffness: 200 },
                    });
                    return (
                      <div
                        key={item.id}
                        style={{
                          backgroundColor: ORDERNFLOW_PALETTE.ticket,
                          border: `1px solid ${ORDERNFLOW_PALETTE.rule}`,
                          borderRadius: 14,
                          padding: '14px 16px',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          translate: `0px ${interpolate(itemSpring, [0, 1], [14, 0])}px`,
                          opacity: interpolate(itemSpring, [0, 0.3, 1], [0.3, 0.9, 1]),
                        }}
                      >
                        <div>
                          <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 16, fontWeight: 700, color: ORDERNFLOW_PALETTE.ink }}>
                            {item.name}
                          </div>
                          <div style={{ fontFamily: FONT_FAMILY.body, fontSize: 12.5, color: ORDERNFLOW_PALETTE.inkSoft }}>
                            {item.modifier}
                          </div>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                          <span style={{ fontFamily: FONT_FAMILY.display, fontSize: 15, fontWeight: 700, color: ORDERNFLOW_PALETTE.ink }}>
                            {item.price}
                          </span>
                          <div
                            style={{
                              width: 28,
                              height: 28,
                              borderRadius: 8,
                              backgroundColor: ORDERNFLOW_PALETTE.ink,
                              color: ORDERNFLOW_PALETTE.ticket,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                            }}
                          >
                            <Plus size={15} />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Send to Kitchen CTA */}
                <div
                  style={{
                    backgroundColor: isSent ? ORDERNFLOW_PALETTE.sage : ORDERNFLOW_PALETTE.chili,
                    color: ORDERNFLOW_PALETTE.ticket,
                    borderRadius: 14,
                    padding: '16px 18px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    fontFamily: FONT_FAMILY.display,
                    fontSize: 16,
                    fontWeight: 700,
                    boxShadow: '0 10px 24px rgba(194, 58, 43, 0.25)',
                    scale: isSent ? `${interpolate(sentBadge, [0, 1], [0.95, 1])}` : '1',
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    {isSent && <Check size={18} strokeWidth={2.8} />}
                    {isSent ? 'Sent to Kitchen (#104)' : 'Send Order to Kitchen'}
                  </span>
                  <span>$22.25</span>
                </div>

                <AnimatedCursor
                  fromX={120}
                  fromY={480}
                  toX={245}
                  toY={698}
                  moveStartFrame={105}
                  moveDurationFrames={36}
                  clickFrame={sendClickFrame}
                  rippleColor={ORDERNFLOW_PALETTE.sage}
                />
              </div>
            </MobileMockup>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
