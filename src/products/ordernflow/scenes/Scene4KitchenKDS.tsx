import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CheckCircle2, Clock, Flame } from 'lucide-react';
import { AnimatedHeadline, BrowserMockup, CameraStage, CheckmarkBadge } from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { ORDERNFLOW_PALETTE } from '../config';
import { DEMO_KITCHEN_TICKETS } from '../data';
import { OrderNFlowLogo } from '../OrderNFlowLogo';

export const Scene4KitchenKDS: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const firingFrame = 90;
  const readyFrame = 180;
  const isReady = frame >= readyFrame;
  const isFiring = frame >= firingFrame && !isReady;

  const badgePop = spring({
    frame: Math.max(0, frame - readyFrame),
    fps,
    config: { damping: 18, stiffness: 260 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: ORDERNFLOW_PALETTE.board,
        backgroundImage: 'radial-gradient(rgba(255, 248, 234, 0.06) 1px, transparent 1px)',
        backgroundSize: '20px 20px',
      }}
    >
      <CameraStage zoomFrom={1} zoomTo={1.025} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '58px 96px',
            display: 'flex',
            flexDirection: 'column',
            gap: 28,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <AnimatedHeadline
              lines={['Zero lost paper slips.', 'Every ticket moving.']}
              fontSize={58}
              color={ORDERNFLOW_PALETTE.ticket}
              accentColor={ORDERNFLOW_PALETTE.amber}
              accentLineIndex={1}
              delayFrames={0}
              staggerFrames={5}
            />
            {isReady && (
              <CheckmarkBadge
                label="Ticket #104 Ready for Pass"
                delayFrames={readyFrame}
                color="#4ADE80"
                textColor={ORDERNFLOW_PALETTE.ticket}
                size="lg"
              />
            )}
          </div>

          <BrowserMockup
            url="ordernflow.vercel.app/app/kitchen"
            width={1540}
            height={690}
            delayFrames={6}
            surfaceColor="#181512"
            borderColor="rgba(255, 250, 241, 0.12)"
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                padding: '28px 34px',
                display: 'flex',
                flexDirection: 'column',
                gap: 24,
                backgroundColor: '#12100E',
              }}
            >
              {/* KDS Top Bar */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                  <OrderNFlowLogo size={40} />
                  <div>
                    <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 20, fontWeight: 700, color: ORDERNFLOW_PALETTE.ticket }}>
                      Kitchen Display • All Stations
                    </div>
                    <div style={{ fontFamily: FONT_FAMILY.mono, fontSize: 13, color: '#A89F94' }}>
                      LIVE STREAM CONNECTED • 3 ACTIVE TICKETS
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: 12 }}>
                  {[
                    { label: 'NEW', color: ORDERNFLOW_PALETTE.chili },
                    { label: 'FIRING', color: ORDERNFLOW_PALETTE.amber },
                    { label: 'READY', color: ORDERNFLOW_PALETTE.sage },
                  ].map((pill) => (
                    <span
                      key={pill.label}
                      style={{
                        fontFamily: FONT_FAMILY.mono,
                        fontSize: 12,
                        fontWeight: 700,
                        color: ORDERNFLOW_PALETTE.ticket,
                        backgroundColor: pill.color,
                        padding: '6px 14px',
                        borderRadius: 999,
                      }}
                    >
                      {pill.label}
                    </span>
                  ))}
                </div>
              </div>

              {/* 3 Live Kitchen Tickets */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24, flex: 1 }}>
                {DEMO_KITCHEN_TICKETS.map((ticket, idx) => {
                  const isFirst = idx === 0;
                  const status = isFirst
                    ? isReady
                      ? 'ready'
                      : isFiring
                        ? 'firing'
                        : 'new'
                    : ticket.status;

                  const headerBg =
                    status === 'new'
                      ? ORDERNFLOW_PALETTE.chili
                      : status === 'firing'
                        ? ORDERNFLOW_PALETTE.amber
                        : ORDERNFLOW_PALETTE.sage;

                  const ticketSpring = spring({
                    frame: Math.max(0, frame - (8 + idx * 8)),
                    fps,
                    config: { damping: 24, stiffness: 200 },
                  });

                  return (
                    <div
                      key={ticket.ticketNo}
                      style={{
                        backgroundColor: ORDERNFLOW_PALETTE.ticket,
                        borderRadius: 18,
                        overflow: 'hidden',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        boxShadow: '0 18px 40px rgba(0, 0, 0, 0.45)',
                        translate: `0px ${interpolate(ticketSpring, [0, 1], [22, 0])}px`,
                        opacity: interpolate(ticketSpring, [0, 0.3, 1], [0.3, 0.9, 1]),
                      }}
                    >
                      <div>
                        {/* Ticket Color Header */}
                        <div
                          style={{
                            backgroundColor: headerBg,
                            color: ORDERNFLOW_PALETTE.ticket,
                            padding: '16px 20px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                          }}
                        >
                          <div>
                            <div style={{ fontFamily: FONT_FAMILY.display, fontSize: 22, fontWeight: 800 }}>
                              {ticket.ticketNo} • {ticket.tableLabel}
                            </div>
                            <div style={{ fontFamily: FONT_FAMILY.mono, fontSize: 12, opacity: 0.9 }}>
                              {status.toUpperCase()}
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontFamily: FONT_FAMILY.mono, fontSize: 15, fontWeight: 700 }}>
                            <Clock size={16} />
                            <span>{ticket.elapsed}</span>
                          </div>
                        </div>

                        {/* Line Items */}
                        <div style={{ padding: '22px 20px', display: 'flex', flexDirection: 'column', gap: 14 }}>
                          {ticket.items.map((line) => (
                            <div
                              key={line}
                              style={{
                                fontFamily: FONT_FAMILY.body,
                                fontSize: 18,
                                fontWeight: 600,
                                color: ORDERNFLOW_PALETTE.ink,
                                paddingBottom: 10,
                                borderBottom: `1px dashed ${ORDERNFLOW_PALETTE.rule}`,
                              }}
                            >
                              {line}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Ticket Action Footer */}
                      <div style={{ padding: '0 20px 20px' }}>
                        <div
                          style={{
                            backgroundColor: status === 'ready' ? ORDERNFLOW_PALETTE.sage : ORDERNFLOW_PALETTE.ink,
                            color: ORDERNFLOW_PALETTE.ticket,
                            borderRadius: 12,
                            padding: '13px 16px',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: 8,
                            fontFamily: FONT_FAMILY.display,
                            fontSize: 16,
                            fontWeight: 700,
                            scale: isFirst && isReady ? `${interpolate(badgePop, [0, 1], [0.94, 1])}` : '1',
                          }}
                        >
                          {status === 'ready' ? (
                            <>
                              <CheckCircle2 size={18} />
                              <span>Ready for Pass</span>
                            </>
                          ) : (
                            <>
                              <Flame size={18} />
                              <span>{status === 'firing' ? 'Mark Ready' : 'Fire Ticket'}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </BrowserMockup>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
