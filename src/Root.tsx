import React from 'react';
import { Composition, Folder } from 'remotion';
import { VIDEO_FORMATS } from './config/formats';
import { tutorpeConfig } from './products/tutorpe/config';
import { TUTORPE_SCENES } from './products/tutorpe/data';
import { getSceneFrames, secToFrames } from './utils/timing';
import { TutorPeExplainer } from './compositions/TutorPeExplainer';
import { OrderNFlowExplainer } from './compositions/OrderNFlowExplainer';
import { ordernflowConfig } from './products/ordernflow/config';
import { ORDERNFLOW_SCENES } from './products/ordernflow/data';
import { Scene1Hook as OrderNFlowScene1 } from './products/ordernflow/scenes/Scene1Hook';
import { Scene2Setup as OrderNFlowScene2 } from './products/ordernflow/scenes/Scene2Setup';
import { Scene3GuestQR as OrderNFlowScene3 } from './products/ordernflow/scenes/Scene3GuestQR';
import { Scene4KitchenKDS as OrderNFlowScene4 } from './products/ordernflow/scenes/Scene4KitchenKDS';
import { Scene5TeamGlobal as OrderNFlowScene5 } from './products/ordernflow/scenes/Scene5TeamGlobal';
import { Scene6CTA as OrderNFlowScene6 } from './products/ordernflow/scenes/Scene6CTA';
import { Scene1Hook } from './products/tutorpe/scenes/Scene1Hook';
import { Scene2Problem } from './products/tutorpe/scenes/Scene2Problem';
import { Scene3Intro } from './products/tutorpe/scenes/Scene3Intro';
import { Scene4FeeManagement } from './products/tutorpe/scenes/Scene4FeeManagement';
import { Scene5WhatsApp } from './products/tutorpe/scenes/Scene5WhatsApp';
import { Scene6AllInOne } from './products/tutorpe/scenes/Scene6AllInOne';
import { Scene7CTA } from './products/tutorpe/scenes/Scene7CTA';

export const RemotionRoot: React.FC = () => {
  const landscape = VIDEO_FORMATS['website-landscape'];
  const totalFrames = secToFrames(tutorpeConfig.videoDurationSeconds, landscape.fps);

  const sceneEntries: Array<{ id: string; component: React.FC }> = [
    { id: 'TutorPe-Scene1-Hook', component: Scene1Hook },
    { id: 'TutorPe-Scene2-Problem', component: Scene2Problem },
    { id: 'TutorPe-Scene3-Intro', component: Scene3Intro },
    { id: 'TutorPe-Scene4-FeeManagement', component: Scene4FeeManagement },
    { id: 'TutorPe-Scene5-WhatsApp', component: Scene5WhatsApp },
    { id: 'TutorPe-Scene6-AllInOne', component: Scene6AllInOne },
    { id: 'TutorPe-Scene7-CTA', component: Scene7CTA },
  ];

  return (
    <>
      <Composition
        id="TutorPeExplainer"
        component={TutorPeExplainer}
        durationInFrames={totalFrames}
        fps={landscape.fps}
        width={landscape.width}
        height={landscape.height}
      />

      <Folder name="TutorPe-Scenes">
        {TUTORPE_SCENES.map((scene, index) => {
          const entry = sceneEntries[index];
          const { durationInFrames } = getSceneFrames(scene, landscape.fps);
          return (
            <Composition
              key={scene.id}
              id={entry.id}
              component={entry.component}
              durationInFrames={durationInFrames}
              fps={landscape.fps}
              width={landscape.width}
              height={landscape.height}
            />
          );
        })}
      </Folder>

      <Composition
        id="OrderNFlowExplainer"
        component={OrderNFlowExplainer}
        durationInFrames={secToFrames(ordernflowConfig.videoDurationSeconds, landscape.fps)}
        fps={landscape.fps}
        width={landscape.width}
        height={landscape.height}
      />

      <Folder name="OrderNFlow-Scenes">
        {[
          { id: 'OrderNFlow-Scene1-Hook', component: OrderNFlowScene1 },
          { id: 'OrderNFlow-Scene2-Setup', component: OrderNFlowScene2 },
          { id: 'OrderNFlow-Scene3-GuestQR', component: OrderNFlowScene3 },
          { id: 'OrderNFlow-Scene4-KitchenKDS', component: OrderNFlowScene4 },
          { id: 'OrderNFlow-Scene5-TeamGlobal', component: OrderNFlowScene5 },
          { id: 'OrderNFlow-Scene6-CTA', component: OrderNFlowScene6 },
        ].map((entry, index) => {
          const scene = ORDERNFLOW_SCENES[index];
          const { durationInFrames } = getSceneFrames(scene, landscape.fps);
          return (
            <Composition
              key={scene.id}
              id={entry.id}
              component={entry.component}
              durationInFrames={durationInFrames}
              fps={landscape.fps}
              width={landscape.width}
              height={landscape.height}
            />
          );
        })}
      </Folder>
    </>
  );
};
