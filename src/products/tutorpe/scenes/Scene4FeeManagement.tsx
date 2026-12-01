import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { AlertTriangle, CheckCircle2, Clock, IndianRupee } from 'lucide-react';
import {
  AnimatedCounter,
  AnimatedHeadline,
  CameraStage,
  CheckmarkBadge,
  DashboardCard,
  GradientBackdrop,
} from '../../../components';
import { FONT_FAMILY } from '../../../utils/timing';
import { DEMO_STUDENTS } from '../data';

export const Scene4FeeManagement: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // At frame 135 (4.5s into scene), Rohan Kulkarni's payment is marked Paid
  const paymentMarkedFrame = 135;
  const isRohanPaid = frame >= paymentMarkedFrame;

  const collectedTarget = isRohanPaid ? 51000 : 48500;
  const pendingTarget = isRohanPaid ? 3200 : 5700;

  const badgeSpring = spring({
    frame: Math.max(0, frame - paymentMarkedFrame),
    fps,
    config: { damping: 18, stiffness: 260 },
  });

  return (
    <AbsoluteFill>
      <GradientBackdrop glowPosition="top-right" accent="#10B981" secondaryAccent="#F59E0B" intensity={0.14} />
      <CameraStage zoomFrom={1} zoomTo={1.025} enterFrames={8} exitFrames={8}>
        <div
          style={{
            width: '100%',
            height: '100%',
            padding: '76px 100px',
            display: 'flex',
            flexDirection: 'column',
            gap: 36,
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <AnimatedHeadline
              lines={['Every rupee tracked.', 'Zero guesswork.']}
              fontSize={68}
              accentLineIndex={1}
              accentColor="#10B981"
              delayFrames={0}
              staggerFrames={5}
            />
            {isRohanPaid && <CheckmarkBadge label="Payment Recorded • ₹2,500" delayFrames={paymentMarkedFrame} size="lg" />}
          </div>

          {/* Top KPI Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
            <DashboardCard
              title="Fees Collected (Dec)"
              accentColor="#10B981"
              icon={<IndianRupee size={20} />}
              value={
                <AnimatedCounter
                  from={42000}
                  to={collectedTarget}
                  prefix="₹"
                  delayFrames={4}
                  durationFrames={28}
                  color="#10B981"
                />
              }
              subtitle="Direct UPI & cash • 0% commission"
              delayFrames={2}
            />
            <DashboardCard
              title="Pending Dues"
              accentColor="#F59E0B"
              icon={<Clock size={20} />}
              value={
                <AnimatedCounter
                  from={8200}
                  to={pendingTarget}
                  prefix="₹"
                  delayFrames={8}
                  durationFrames={28}
                  color="#F59E0B"
                />
              }
              subtitle="Prioritized for quick follow-up"
              delayFrames={8}
            />
            <DashboardCard
              title="Overdue Accounts"
              accentColor="#EF4444"
              icon={<AlertTriangle size={20} />}
              value={
                <AnimatedCounter
                  from={0}
                  to={1}
                  delayFrames={12}
                  durationFrames={20}
                  color="#FAFAFA"
                />
              }
              subtitle="Flagged automatically by due date"
              delayFrames={14}
            />
          </div>

          {/* Interactive Ledger Table */}
          <div
            style={{
              flex: 1,
              backgroundColor: '#121216',
              border: '1px solid rgba(255,255,255,0.09)',
              borderRadius: 20,
              padding: '24px 30px',
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
            }}
          >
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '2fr 2fr 1.2fr 1.4fr 1.2fr',
                padding: '0 16px 12px',
                borderBottom: '1px solid rgba(255,255,255,0.08)',
                fontFamily: FONT_FAMILY.mono,
                fontSize: 13,
                color: '#71717A',
              }}
            >
              <span>STUDENT</span>
              <span>BATCH</span>
              <span>FEE</span>
              <span>DUE STATUS</span>
              <span style={{ textAlign: 'right' }}>STATUS</span>
            </div>

            {DEMO_STUDENTS.map((student, idx) => {
              const isRohan = student.id === 'st-3';
              const effectiveStatus = isRohan && isRohanPaid ? 'paid' : student.status;
              const statusColor =
                effectiveStatus === 'paid'
                  ? '#10B981'
                  : effectiveStatus === 'overdue'
                    ? '#EF4444'
                    : '#F59E0B';

              const rowSpring = spring({
                frame: Math.max(0, frame - (10 + idx * 6)),
                fps,
                config: { damping: 24, stiffness: 210 },
              });

              return (
                <div
                  key={student.id}
                  style={{
                    display: 'grid',
                    gridTemplateColumns: '2fr 2fr 1.2fr 1.4fr 1.2fr',
                    alignItems: 'center',
                    padding: '16px 16px',
                    borderRadius: 14,
                    backgroundColor: isRohan && isRohanPaid ? 'rgba(16, 185, 129, 0.08)' : '#18181D',
                    border:
                      isRohan && isRohanPaid
                        ? '1px solid rgba(16, 185, 129, 0.35)'
                        : '1px solid rgba(255,255,255,0.05)',
                    translate: `0px ${interpolate(rowSpring, [0, 1], [16, 0])}px`,
                    opacity: interpolate(rowSpring, [0, 0.3, 1], [0.3, 0.9, 1]),
                  }}
                >
                  <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 19, fontWeight: 600, color: '#FAFAFA' }}>
                    {student.studentName}
                  </span>
                  <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 16, color: '#A1A1AA' }}>
                    {student.batch}
                  </span>
                  <span style={{ fontFamily: FONT_FAMILY.display, fontSize: 20, fontWeight: 700, color: '#FAFAFA' }}>
                    ₹{student.amount.toLocaleString('en-IN')}
                  </span>
                  <span style={{ fontFamily: FONT_FAMILY.body, fontSize: 15, color: '#A1A1AA' }}>
                    {isRohan && isRohanPaid ? 'Paid just now' : student.dueLabel}
                  </span>
                  <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        fontFamily: FONT_FAMILY.mono,
                        fontSize: 13,
                        fontWeight: 600,
                        color: statusColor,
                        backgroundColor:
                          effectiveStatus === 'paid'
                            ? 'rgba(16, 185, 129, 0.14)'
                            : effectiveStatus === 'overdue'
                              ? 'rgba(239, 68, 68, 0.14)'
                              : 'rgba(245, 158, 11, 0.14)',
                        padding: '6px 14px',
                        borderRadius: 999,
                        scale: isRohan && isRohanPaid ? `${interpolate(badgeSpring, [0, 1], [0.85, 1])}` : '1',
                      }}
                    >
                      {effectiveStatus === 'paid' && <CheckCircle2 size={14} />}
                      {effectiveStatus.toUpperCase()}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CameraStage>
    </AbsoluteFill>
  );
};
