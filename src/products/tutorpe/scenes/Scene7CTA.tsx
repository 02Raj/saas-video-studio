import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CallToActionScreen, CameraStage, GradientBackdrop } from '../../../components';
import { tutorpeConfig } from '../config';
import { TutorPeLogo } from '../TutorPeLogo';

export const Scene7CTA: React.FC = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="center" accent="#F59E0B" secondaryAccent="#10B981" intensity={0.18} />
      <CameraStage zoomFrom={1} zoomTo={1.03} enterFrames={8} exitFrames={0}>
        <CallToActionScreen
          logo={<TutorPeLogo size={72} />}
          productName={tutorpeConfig.name}
          headlineLines={['Teach More.', 'Manage Less.']}
          buttonText={tutorpeConfig.cta.buttonText}
          website={tutorpeConfig.website}
          subtext={tutorpeConfig.cta.subtext}
          accentColor={tutorpeConfig.brandColors.accent}
        />
      </CameraStage>
    </AbsoluteFill>
  );
};
