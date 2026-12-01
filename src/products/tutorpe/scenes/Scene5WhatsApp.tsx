import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { MessageCircle, ShieldCheck } from 'lucide-react';
import {
  AnimatedCursor,
  AnimatedHeadline,
  CameraStage,
  GradientBackdrop,
  MobileMockup,
  WhatsAppCard,
  WordReveal,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { DEMO_STUDENTS, DEMO_WHATSAPP_REMINDER } from '../data';

export const Scene5WhatsApp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const ananya = DEMO_STUDENTS[1]; // Overdue demo student
  const clickRemindFrame = 75;
  const whatsappOpenFrame = 88;
  const whatsappSendFrame = 135;

  const isRemindClicked = frame >= clickRemindFrame;
  const phoneSpring = spring({
    frame: Math.max(0, frame - whatsappOpenFrame),
    fps,
    config: { damping: 24, stiffness: 180 },
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="top-right" accent="#10B981" secondaryAccent="#F59E0B" intensity={0.16} />
      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '76px 100px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 60,
            position: 'relative',
          }}
        >
          {/* Left: Headline + TutorPe Pending Row + Cursor */}
          <div style={{ flex: 1.15, display: 'flex', flexDirection: 'column', gap: 28, position: 'relative' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                alignSelf: 'flex-start',
                padding: '7px 14px',
                borderRadius: 999,
                backgroundColor: 'rgba(16, 185, 129, 0.12)',
                border: '1px solid rgba(16, 185, 129, 0.3)',
                color: '#10B981',
                fontFamily: FONT_FAMILY.mono,
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              <ShieldCheck size={15} />
              <span>SAFE MODE • SENT FROM YOUR OWN NUMBER</span>
            </div>

            <AnimatedHeadline
              lines={['Polite WhatsApp', 'reminders in one tap.']}
              fontSize={68}
              accentLineIndex={1}
              accentColor="#10B981"
              delayFrames={0}
              staggerFrames={5}
            />

            <WordReveal
              text="Tap Remind in TutorPe. Your pre-filled message opens in WhatsApp ready for your confirmation."
              fontSize={24}
              delayFrames={14}
              highlightWords={['pre-filled', 'WhatsApp', 'confirmation']}
              highlightColor="#FAFAFA"
            />

            {/* Pending Student Card */}
            <div
              style={{
                marginTop: 12,
                backgroundColor: '#121216',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 20,
                padding: '26px 28px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                boxShadow: '0 24px 54px rgba(0,0,0,0.5)',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <span
                    style={{
                      fontFamily: FONT_FAMILY.display,
                      fontSize: 24,
                      fontWeight: 700,
                      color: '#FAFAFA',
                    }}
                  >
                    {ananya.studentName}
                  </span>
                  <span
                    style={{
                      fontFamily: FONT_FAMILY.mono,
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#F59E0B',
                      backgroundColor: 'rgba(245, 158, 11, 0.14)',
                      padding: '4px 10px',
                      borderRadius: 999,
                    }}
                  >
                    OVERDUE • ₹3,200
                  </span>
                </div>
                <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 16, color: '#A1A1AA' }}>
                  {ananya.batch} • {ananya.parentPhone}
                </span>
              </div>

              <div
                style={{
                  backgroundColor: isRemindClicked ? '#10B981' : '#F59E0B',
                  color: '#09090B',
                  fontFamily: FONT_FAMILY.display,
                  fontSize: 17,
                  fontWeight: 700,
                  padding: '13px 22px',
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  scale:
                    frame >= clickRemindFrame - 4 && frame <= clickRemindFrame + 6
                      ? `${interpolate(frame, [clickRemindFrame - 4, clickRemindFrame, clickRemindFrame + 6], [1, 0.9, 1])}`
                      : '1',
                }}
              >
                <MessageCircle size={18} strokeWidth={2.4} />
                <span>{isRemindClicked ? 'Opened in WhatsApp' : 'Remind'}</span>
              </div>

              {/* Cursor moves directly to the Remind button at right side of this card */}
              <AnimatedCursor
                fromX={520}
                fromY={170}
                toX={730}
                toY={54}
                moveStartFrame={36}
                moveDurationFrames={30}
                clickFrame={clickRemindFrame}
                rippleColor="#10B981"
              />
            </div>
          </div>

          {/* Right: Mobile Mockup with WhatsApp Safe Mode */}
          <div
            style={{
              flex: 0.75,
              display: 'flex',
              justifyContent: 'center',
              opacity: interpolate(phoneSpring, [0, 0.25, 1], [0.55, 0.95, 1]),
              scale: `${interpolate(phoneSpring, [0, 1], [0.94, 1])}`,
            }}
          >
            <MobileMockup width={420} height={820} delayFrames={0}>
              <WhatsAppCard
                recipientName="Ananya's Parent"
                recipientPhone={ananya.parentPhone}
                messageText={DEMO_WHATSAPP_REMINDER}
                sentFrame={whatsappSendFrame}
              />
            </MobileMockup>
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
