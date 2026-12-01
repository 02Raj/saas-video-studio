import React from 'react';
import { AbsoluteFill } from 'remotion';
import { Calculator, CalendarX2, MessageSquareWarning, NotebookPen } from 'lucide-react';
import {
  AnimatedHeadline,
  CameraStage,
  ComparisonCard,
  GradientBackdrop,
  WordReveal,
} from '../../../components';

export const Scene2Problem: React.FC = () => {
  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="bottom-left" accent="#F59E0B" intensity={0.14} />
      <CameraStage zoomFrom={1} zoomTo={1.02} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '84px 110px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            <AnimatedHeadline
              lines={['Manual fee tracking', 'costs you hours every week.']}
              fontSize={72}
              accentLineIndex={1}
              accentColor="#F59E0B"
              delayFrames={0}
              staggerFrames={6}
            />
            <WordReveal
              text="When your coaching grows, paper notebooks and mental math break down fast."
              fontSize={26}
              delayFrames={16}
              highlightWords={['break', 'down']}
              highlightColor="#FAFAFA"
            />
          </div>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 28,
            }}
          >
            <ComparisonCard
              variant="problem"
              badgeText="ISSUE 01"
              title="Scattered Paper Registers"
              description="Flipping through notebooks to check who paid for November or December."
              icon={<NotebookPen size={22} />}
              delayFrames={6}
            />
            <ComparisonCard
              variant="problem"
              badgeText="ISSUE 02"
              title="Manual Fee Calculations"
              description="Tracking partial payments, batch changes, and pending balances by hand."
              icon={<Calculator size={22} />}
              delayFrames={16}
            />
            <ComparisonCard
              variant="problem"
              badgeText="ISSUE 03"
              title="Forgotten Due Dates"
              description="Overdue fees slip through the cracks between daily classes and exams."
              icon={<CalendarX2 size={22} />}
              delayFrames={26}
            />
            <ComparisonCard
              variant="problem"
              badgeText="ISSUE 04"
              title="Awkward Follow-Ups"
              description="Typing individual fee reminder messages to parents late at night."
              icon={<MessageSquareWarning size={22} />}
              delayFrames={36}
            />
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
