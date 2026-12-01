import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { getSceneFrames } from '../utils/timing';
import { TUTORPE_SCENES } from '../products/tutorpe/data';
import { Scene1Hook } from '../products/tutorpe/scenes/Scene1Hook';
import { Scene2Problem } from '../products/tutorpe/scenes/Scene2Problem';
import { Scene3Intro } from '../products/tutorpe/scenes/Scene3Intro';
import { Scene4FeeManagement } from '../products/tutorpe/scenes/Scene4FeeManagement';
import { Scene5WhatsApp } from '../products/tutorpe/scenes/Scene5WhatsApp';
import { Scene6AllInOne } from '../products/tutorpe/scenes/Scene6AllInOne';
import { Scene7CTA } from '../products/tutorpe/scenes/Scene7CTA';

export interface TutorPeExplainerProps {
  /** Optional audio file path in public/audio/ when licensed soundtrack is added */
  backgroundAudioSrc?: string;
}

const SCENE_COMPONENTS: Record<string, React.FC> = {
  'scene-1-hook': Scene1Hook,
  'scene-2-problem': Scene2Problem,
  'scene-3-intro': Scene3Intro,
  'scene-4-fees': Scene4FeeManagement,
  'scene-5-whatsapp': Scene5WhatsApp,
  'scene-6-all-in-one': Scene6AllInOne,
  'scene-7-cta': Scene7CTA,
};

export const TutorPeExplainer: React.FC<TutorPeExplainerProps> = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: '#09090B' }}>
      {TUTORPE_SCENES.map((scene, index) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];
        const { from, durationInFrames } = getSceneFrames(scene, fps);
        const voiceoverFile = `audio/tutorpe/scene-${index + 1}.wav`;

        return (
          <Sequence
            key={scene.id}
            name={scene.title}
            from={from}
            durationInFrames={durationInFrames}
          >
            <SceneComponent />
            <Sequence from={2} durationInFrames={Math.max(1, durationInFrames - 2)}>
              <Audio src={staticFile(voiceoverFile)} volume={0.95} />
            </Sequence>
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
