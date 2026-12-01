import React from 'react';

export interface TutorPeLogoProps {
  size?: number;
}

export const TutorPeLogo: React.FC<TutorPeLogoProps> = ({ size = 64 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.24),
        background: 'linear-gradient(135deg, #F59E0B 0%, #D97706 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 14px 32px rgba(245, 158, 11, 0.28)',
      }}
    >
      <svg
        width={Math.round(size * 0.62)}
        height={Math.round(size * 0.62)}
        viewBox="0 0 32 32"
        fill="none"
      >
        <path
          d="M6 8.5H26M16 8.5V24.5"
          stroke="#09090B"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
        <circle cx="23.5" cy="21.5" r="4.5" fill="#10B981" stroke="#09090B" strokeWidth="2" />
      </svg>
    </div>
  );
};
