import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { CheckCircle2, IndianRupee, Users, Layers } from 'lucide-react';
import {
  AnimatedHeadline,
  BrowserMockup,
  CameraStage,
  GradientBackdrop,
  LogoReveal,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { DEMO_INSTITUTE_NAME, DEMO_STUDENTS } from '../data';
import { TutorPeLogo } from '../TutorPeLogo';

export const Scene3Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerOpacity = interpolate(frame, [0, 14], [0.5, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const dashboardScale = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 28, stiffness: 160 },
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="center" accent="#F59E0B" secondaryAccent="#10B981" intensity={0.15} />
      <CameraStage zoomFrom={0.99} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '56px 96px',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 28,
          }}
        >
          {/* Top Brand + Headline */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 14,
              opacity: headerOpacity,
            }}
          >
            <LogoReveal
              logo={<TutorPeLogo size={54} />}
              name="TutorPe"
              delayFrames={0}
              size="md"
            />
            <AnimatedHeadline
              lines={['Meet TutorPe. Your smart coaching management assistant.']}
              fontSize={46}
              align="center"
              delayFrames={6}
              maxWidth={1450}
            />
          </div>

          {/* Browser Mockup revealing Dashboard */}
          <div
            style={{
              scale: `${interpolate(dashboardScale, [0, 1], [0.95, 1])}`,
            }}
          >
            <BrowserMockup url="app.tutorpe.in/dashboard" width={1440} height={680} delayFrames={12}>
              <div
                style={{
                  width: '100%',
                  height: '100%',
                  backgroundColor: '#0C0C0F',
                  padding: '32px 40px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 26,
                }}
              >
                {/* App Top Bar */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <TutorPeLogo size={38} />
                    <div>
                      <div
                        style={{
                          fontFamily: FONT_FAMILY.display,
                          fontSize: 20,
                          fontWeight: 700,
                          color: '#FAFAFA',
                        }}
                      >
                        {DEMO_INSTITUTE_NAME}
                      </div>
                      <div style={{ fontFamily: FONT_FAMILY.body, fontSize: 13, color: '#71717A' }}>
                        December Overview
                      </div>
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: 'rgba(16, 185, 129, 0.14)',
                      border: '1px solid rgba(16, 185, 129, 0.3)',
                      color: '#10B981',
                      fontFamily: FONT_FAMILY.mono,
                      fontSize: 13,
                      fontWeight: 600,
                      padding: '8px 16px',
                      borderRadius: 999,
                    }}
                  >
                    ACTIVE • 0% GATEWAY FEE
                  </div>
                </div>

                {/* 3 Summary Stat Tiles */}
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
                  {[
                    {
                      label: 'Collected This Month',
                      val: '₹48,500',
                      color: '#10B981',
                      icon: <IndianRupee size={20} />,
                    },
                    {
                      label: 'Active Students',
                      val: '42',
                      color: '#FAFAFA',
                      icon: <Users size={20} />,
                    },
                    {
                      label: 'Active Batches',
                      val: '4 Batches',
                      color: '#F59E0B',
                      icon: <Layers size={20} />,
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      style={{
                        backgroundColor: '#141419',
                        border: '1px solid rgba(255,255,255,0.08)',
                        borderRadius: 16,
                        padding: '22px 24px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: 10,
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          color: '#A1A1AA',
                          fontFamily: FONT_FAMILY.body,
                          fontSize: 15,
                        }}
                      >
                        <span>{item.label}</span>
                        <span style={{ color: item.color }}>{item.icon}</span>
                      </div>
                      <div
                        style={{
                          fontFamily: FONT_FAMILY.display,
                          fontSize: 34,
                          fontWeight: 700,
                          color: item.color,
                        }}
                      >
                        {item.val}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Recent Fee Activity */}
                <div
                  style={{
                    flex: 1,
                    backgroundColor: '#141419',
                    border: '1px solid rgba(255,255,255,0.08)',
                    borderRadius: 16,
                    padding: '22px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 14,
                  }}
                >
                  <div
                    style={{
                      fontFamily: FONT_FAMILY.display,
                      fontSize: 18,
                      fontWeight: 600,
                      color: '#FAFAFA',
                    }}
                  >
                    Recent Fee Status
                  </div>
                  {DEMO_STUDENTS.map((s) => (
                    <div
                      key={s.id}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '12px 16px',
                        borderRadius: 12,
                        backgroundColor: '#1A1A20',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <CheckCircle2
                          size={18}
                          color={s.status === 'paid' ? '#10B981' : '#F59E0B'}
                        />
                        <span
                          style={{
                            fontFamily: FONT_FAMILY.body,
                            fontSize: 16,
                            fontWeight: 600,
                            color: '#FAFAFA',
                          }}
                        >
                          {s.studentName}
                        </span>
                        <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 14, color: '#71717A' }}>
                          {s.batch}
                        </span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                        <span
                          style={{
                            fontFamily: FONT_FAMILY.display,
                            fontSize: 17,
                            fontWeight: 700,
                            color: '#FAFAFA',
                          }}
                        >
                          ₹{s.amount.toLocaleString('en-IN')}
                        </span>
                        <span
                          style={{
                            fontFamily: FONT_FAMILY.mono,
                            fontSize: 12,
                            fontWeight: 600,
                            color: s.status === 'paid' ? '#10B981' : '#F59E0B',
                          }}
                        >
                          {s.status.toUpperCase()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </BrowserMockup>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
