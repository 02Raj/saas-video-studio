import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AlertCircle, Bell, BookOpen } from 'lucide-react';
import {
  AnimatedHeadline,
  CameraStage,
  GradientBackdrop,
  WordReveal,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { DEMO_STUDENTS } from '../data';

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardSpring = spring({
    frame,
    fps,
    config: { damping: 26, stiffness: 180, mass: 0.9 },
  });

  const reminderPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.8 },
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="top-right" accent="#F59E0B" intensity={0.16} />
      <CameraStage zoomFrom={1} zoomTo={1.03} enterFrames={0} exitFrames={10}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '90px 100px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 64,
          }}
        >
          {/* Left: Bold Emotional Hook */}
          <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 28 }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                alignSelf: 'flex-start',
                padding: '8px 16px',
                borderRadius: 999,
                backgroundColor: 'rgba(245, 158, 11, 0.12)',
                border: '1px solid rgba(245, 158, 11, 0.3)',
                color: '#F59E0B',
                fontFamily: FONT_FAMILY.mono,
                fontSize: 15,
                fontWeight: 600,
              }}
            >
              <BookOpen size={16} />
              <span>FOR INDIAN TUTORS &amp; COACHING INSTITUTES</span>
            </div>

            <AnimatedHeadline
              lines={['Padhana aapka', 'kaam hai.', 'Fees ke peeche', 'bhaagna nahi.']}
              fontSize={82}
              lineHeight={1.06}
              accentLineIndex={2}
              accentColor="#F59E0B"
              delayFrames={0}
              staggerFrames={6}
            />

            <WordReveal
              text="Focus on teaching your students while every batch fee stays clear and tracked."
              fontSize={26}
              delayFrames={24}
              highlightWords={['teaching', 'clear', 'tracked']}
              highlightColor="#FAFAFA"
            />
          </div>

          {/* Right: Animated Fee Register & Pending Indicators */}
          <div
            style={{
              flex: 0.9,
              display: 'flex',
              flexDirection: 'column',
              gap: 18,
              translate: `0px ${interpolate(cardSpring, [0, 1], [30, 0])}px`,
              opacity: interpolate(cardSpring, [0, 0.4, 1], [0.5, 0.95, 1]),
            }}
          >
            <div
              style={{
                backgroundColor: '#121216',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 22,
                padding: 28,
                boxShadow: '0 28px 64px rgba(0,0,0,0.6)',
                display: 'flex',
                flexDirection: 'column',
                gap: 16,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: 14,
                  borderBottom: '1px solid rgba(255,255,255,0.08)',
                }}
              >
                <span
                  style={{
                    fontFamily: FONT_FAMILY.display,
                    fontSize: 22,
                    fontWeight: 700,
                    color: '#FAFAFA',
                  }}
                >
                  December Fee Register (Demo)
                </span>
                <span
                  style={{
                    fontFamily: FONT_FAMILY.mono,
                    fontSize: 13,
                    color: '#F59E0B',
                    backgroundColor: 'rgba(245, 158, 11, 0.14)',
                    padding: '5px 12px',
                    borderRadius: 999,
                  }}
                >
                  2 PENDING
                </span>
              </div>

              {DEMO_STUDENTS.slice(0, 3).map((student, idx) => {
                const rowProgress = spring({
                  frame: Math.max(0, frame - (8 + idx * 8)),
                  fps,
                  config: { damping: 24, stiffness: 210 },
                });
                const isOverdue = student.status === 'overdue';
                const isPending = student.status === 'pending';

                return (
                  <div
                    key={student.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '16px 18px',
                      borderRadius: 14,
                      backgroundColor: '#18181D',
                      border: isOverdue
                        ? '1px solid rgba(245, 158, 11, 0.35)'
                        : '1px solid rgba(255,255,255,0.06)',
                      translate: `0px ${interpolate(rowProgress, [0, 1], [16, 0])}px`,
                      opacity: interpolate(rowProgress, [0, 0.3, 1], [0.35, 0.9, 1]),
                    }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <span
                        style={{
                          fontFamily: FONT_FAMILY.body,
                          fontSize: 19,
                          fontWeight: 600,
                          color: '#FAFAFA',
                        }}
                      >
                        {student.studentName}
                      </span>
                      <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 14, color: '#A1A1AA' }}>
                        {student.batch}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                      <span
                        style={{
                          fontFamily: FONT_FAMILY.display,
                          fontSize: 20,
                          fontWeight: 700,
                          color: '#FAFAFA',
                        }}
                      >
                        ₹{student.amount.toLocaleString('en-IN')}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: 6,
                          fontFamily: FONT_FAMILY.mono,
                          fontSize: 12,
                          fontWeight: 600,
                          padding: '6px 10px',
                          borderRadius: 999,
                          color: isOverdue ? '#F59E0B' : isPending ? '#FCD34D' : '#10B981',
                          backgroundColor: isOverdue
                            ? 'rgba(245, 158, 11, 0.16)'
                            : isPending
                              ? 'rgba(252, 211, 77, 0.12)'
                              : 'rgba(16, 185, 129, 0.14)',
                        }}
                      >
                        {isOverdue && <AlertCircle size={13} />}
                        {student.status.toUpperCase()}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Floating Reminder Toast */}
            <div
              style={{
                alignSelf: 'flex-end',
                backgroundColor: '#18181D',
                border: '1px solid rgba(16, 185, 129, 0.35)',
                borderRadius: 16,
                padding: '16px 22px',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                boxShadow: '0 20px 44px rgba(0,0,0,0.55)',
                scale: `${interpolate(reminderPop, [0, 1], [0.88, 1])}`,
                opacity: interpolate(reminderPop, [0, 0.3, 1], [0, 0.9, 1]),
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: 10,
                  backgroundColor: 'rgba(16, 185, 129, 0.15)',
                  color: '#10B981',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Bell size={18} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span
                  style={{
                    fontFamily: FONT_FAMILY.body,
                    fontSize: 16,
                    fontWeight: 600,
                    color: '#FAFAFA',
                  }}
                >
                  2 fee reminders ready to send
                </span>
                <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 13, color: '#A1A1AA' }}>
                  No more chasing students after class
                </span>
              </div>
            </div>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
