import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { Check, CheckCheck, Send } from 'lucide-react';
import { SPRING_PRESETS } from '../../utils/easings';
import { FONT_FAMILY } from '../../utils/timing';

export interface WhatsAppCardProps {
  recipientName: string;
  recipientPhone: string;
  messageText: string;
  timestamp?: string;
  delayFrames?: number;
  /** Frame when the tutor confirms sending inside WhatsApp */
  sentFrame?: number;
}

export const WhatsAppCard: React.FC<WhatsAppCardProps> = ({
  recipientName,
  recipientPhone,
  messageText,
  timestamp = '10:15 AM',
  delayFrames = 0,
  sentFrame = 90,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enter = spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PRESETS.snappy,
  });

  const isSent = frame >= sentFrame;
  const sentSpring = isSent
    ? spring({
        frame: frame - sentFrame,
        fps,
        config: SPRING_PRESETS.pop,
      })
    : 0;

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        backgroundColor: '#0B141A',
        fontFamily: FONT_FAMILY.body,
        opacity: interpolate(enter, [0, 0.3, 1], [0.4, 0.9, 1]),
      }}
    >
      {/* WhatsApp Header */}
      <div
        style={{
          backgroundColor: '#1F2C34',
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          borderBottom: '1px solid rgba(255,255,255,0.06)',
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: 999,
            backgroundColor: '#10B981',
            color: '#09090B',
            fontWeight: 700,
            fontSize: 16,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {recipientName.charAt(0)}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <span style={{ color: '#FAFAFA', fontSize: 16, fontWeight: 600 }}>{recipientName}</span>
          <span style={{ color: '#8696A0', fontSize: 12 }}>{recipientPhone}</span>
        </div>
      </div>

      {/* Chat Area */}
      <div
        style={{
          flex: 1,
          padding: '22px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          gap: 14,
          backgroundImage:
            'radial-gradient(rgba(255,255,255,0.03) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      >
        {/* Safe Mode Indicator */}
        <div
          style={{
            alignSelf: 'center',
            backgroundColor: 'rgba(245, 158, 11, 0.14)',
            border: '1px solid rgba(245, 158, 11, 0.25)',
            color: '#FCD34D',
            fontSize: 12,
            fontWeight: 500,
            padding: '6px 12px',
            borderRadius: 10,
            textAlign: 'center',
          }}
        >
          Pre-filled from TutorPe • Send from your number
        </div>

        {/* Outgoing Message Bubble (appears when sent) */}
        {isSent && (
          <div
            style={{
              alignSelf: 'flex-end',
              maxWidth: '88%',
              backgroundColor: '#005C4B',
              borderRadius: '14px 4px 14px 14px',
              padding: '12px 14px',
              color: '#E9EDEF',
              fontSize: 14.5,
              lineHeight: 1.48,
              boxShadow: '0 4px 14px rgba(0,0,0,0.35)',
              scale: `${interpolate(sentSpring, [0, 1], [0.9, 1])}`,
              translate: `0px ${interpolate(sentSpring, [0, 1], [16, 0])}px`,
              whiteSpace: 'pre-line',
            }}
          >
            {messageText}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'flex-end',
                gap: 4,
                marginTop: 6,
                fontSize: 11,
                color: '#A7F3D0',
              }}
            >
              <span>{timestamp}</span>
              <CheckCheck size={14} color="#38BDF8" />
            </div>
          </div>
        )}
      </div>

      {/* Composer Bar */}
      <div
        style={{
          backgroundColor: '#1F2C34',
          padding: '12px 14px',
          display: 'flex',
          alignItems: 'center',
          gap: 10,
        }}
      >
        <div
          style={{
            flex: 1,
            backgroundColor: '#2A3942',
            borderRadius: 18,
            padding: '10px 14px',
            color: isSent ? '#8696A0' : '#E9EDEF',
            fontSize: 13.5,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
          }}
        >
          {isSent ? 'Message' : messageText.split('\n')[0]}
        </div>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: 999,
            backgroundColor: '#10B981',
            color: '#09090B',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            scale:
              frame >= sentFrame - 6 && frame <= sentFrame + 4
                ? `${interpolate(frame, [sentFrame - 6, sentFrame, sentFrame + 4], [1, 0.86, 1])}`
                : '1',
          }}
        >
          {isSent ? <Check size={20} strokeWidth={2.5} /> : <Send size={18} />}
        </div>
      </div>
    </div>
  );
};
