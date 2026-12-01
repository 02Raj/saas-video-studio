import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CheckSquare, FileText, Layers, Users } from 'lucide-react';
import {
  AnimatedHeadline,
  CameraStage,
  CheckmarkBadge,
  DashboardCard,
  GradientBackdrop,
  WordReveal,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { tutorpeConfig } from '../config';

const ICON_MAP: Record<string, React.ReactNode> = {
  Users: <Users size={22} />,
  Layers: <Layers size={22} />,
  CheckSquare: <CheckSquare size={22} />,
  FileText: <FileText size={22} />,
};

export const Scene6AllInOne: React.FC = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="center" accent="#F59E0B" secondaryAccent="#10B981" intensity={0.14} />
      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '80px 110px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 52,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <AnimatedHeadline
                lines={['Everything your coaching needs.', 'In one place.']}
                fontSize={64}
                accentLineIndex={1}
                accentColor="#F59E0B"
                delayFrames={0}
                staggerFrames={5}
              />
              <WordReveal
                text="Built to run smoothly on mobile, tablet, or desktop — without any complicated setup."
                fontSize={24}
                delayFrames={14}
                highlightWords={['mobile,', 'tablet,', 'desktop']}
                highlightColor="#FAFAFA"
              />
            </div>

            <CheckmarkBadge label="Works as a PWA" delayFrames={24} size="md" />
          </div>

          {/* 2x2 Feature Modules */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 28,
            }}
          >
            {tutorpeConfig.features.map((feature, index) => {
              const isSuccessAccent = index % 2 === 1;
              const accent = isSuccessAccent ? '#10B981' : '#F59E0B';

              return (
                <DashboardCard
                  key={feature.id}
                  title={`MODULE 0${index + 1}`}
                  accentColor={accent}
                  icon={ICON_MAP[feature.iconName]}
                  delayFrames={6 + index * 10}
                  padding={34}
                >
                  <div
                    style={{
                      fontFamily: FONT_FAMILY.display,
                      fontSize: 30,
                      fontWeight: 700,
                      color: '#FAFAFA',
                      letterSpacing: '-0.02em',
                    }}
                  >
                    {feature.title}
                  </div>
                  <div
                    style={{
                      fontFamily: FONT_FAMILY.body,
                      fontSize: 20,
                      lineHeight: 1.45,
                      color: '#A1A1AA',
                    }}
                  >
                    {feature.subtitle}
                  </div>
                </DashboardCard>
              );
            })}
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
