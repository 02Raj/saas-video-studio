import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import { getSceneFrames } from '../utils/timing';
import { ORDERNFLOW_PALETTE } from '../products/ordernflow/config';
import { ORDERNFLOW_SCENES } from '../products/ordernflow/data';
import { Scene1Hook } from '../products/ordernflow/scenes/Scene1Hook';
import { Scene2Setup } from '../products/ordernflow/scenes/Scene2Setup';
import { Scene3GuestQR } from '../products/ordernflow/scenes/Scene3GuestQR';
import { Scene4KitchenKDS } from '../products/ordernflow/scenes/Scene4KitchenKDS';
import { Scene5TeamGlobal } from '../products/ordernflow/scenes/Scene5TeamGlobal';
import { Scene6CTA } from '../products/ordernflow/scenes/Scene6CTA';

const SCENE_COMPONENTS: Record<string, React.FC> = {
  'scene-1-hook': Scene1Hook,
  'scene-2-setup': Scene2Setup,
  'scene-3-guest-qr': Scene3GuestQR,
  'scene-4-kitchen-kds': Scene4KitchenKDS,
  'scene-5-team-global': Scene5TeamGlobal,
  'scene-6-cta': Scene6CTA,
};

export const OrderNFlowExplainer: React.FC = () => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: ORDERNFLOW_PALETTE.paper }}>
      <Audio src={staticFile('audio/ordernflow/theme.wav')} volume={0.45} />

      {ORDERNFLOW_SCENES.map((scene) => {
        const SceneComponent = SCENE_COMPONENTS[scene.id];
        const { from, durationInFrames } = getSceneFrames(scene, fps);

        return (
          <Sequence
            key={scene.id}
            name={scene.title}
            from={from}
            durationInFrames={durationInFrames}
          >
            <SceneComponent />
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
