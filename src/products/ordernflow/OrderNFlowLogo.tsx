import React from 'react';
import { ORDERNFLOW_PALETTE } from './config';

export interface OrderNFlowLogoProps {
  size?: number;
}

/**
 * Faithful recreation of OrderNFlow's BrandMark from src/components/brand.tsx
 */
export const OrderNFlowLogo: React.FC<OrderNFlowLogoProps> = ({ size = 56 }) => {
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.25),
        backgroundColor: ORDERNFLOW_PALETTE.chili,
        color: ORDERNFLOW_PALETTE.ticket,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "Georgia, 'Times New Roman', serif",
        fontSize: Math.round(size * 0.36),
        fontWeight: 700,
        letterSpacing: '-0.02em',
        boxShadow: '0 12px 28px rgba(194, 58, 43, 0.28)',
        flexShrink: 0,
      }}
    >
      ONF
    </div>
  );
};
