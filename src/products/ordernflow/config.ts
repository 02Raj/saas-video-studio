import { validateProductConfig, type ProductConfig } from '../../config/productSchema';

/**
 * OrderNFlow brand colors extracted directly from D:\@Projects\orderflow-\src\app\globals.css
 */
export const ORDERNFLOW_PALETTE = {
  paper: '#F4EBE0',
  paper2: '#EFE3D1',
  ticket: '#FFFAF1',
  board: '#12100E',
  ink: '#1A1612',
  inkSoft: '#6A6158',
  rule: '#DDD0BC',
  chili: '#C23A2B',
  chiliDark: '#9B2C21',
  sage: '#2F5D4A',
  amber: '#C49212',
} as const;

export const ordernflowConfig: ProductConfig = validateProductConfig({
  id: 'ordernflow',
  name: 'OrderNFlow',
  tagline: 'Serve every order on time.',
  description:
    'Browser POS and live kitchen display for independent cafés and restaurants worldwide. QR on the table → ticket on the kitchen screen.',
  website: 'ordernflow.vercel.app',
  appUrl: 'ordernflow.vercel.app/demo',
  brandColors: {
    background: ORDERNFLOW_PALETTE.paper,
    surface: ORDERNFLOW_PALETTE.ticket,
    surfaceElevated: ORDERNFLOW_PALETTE.paper2,
    border: ORDERNFLOW_PALETTE.rule,
    textPrimary: ORDERNFLOW_PALETTE.ink,
    textSecondary: ORDERNFLOW_PALETTE.inkSoft,
    accent: ORDERNFLOW_PALETTE.chili,
    success: ORDERNFLOW_PALETTE.sage,
    danger: ORDERNFLOW_PALETTE.chiliDark,
  },
  features: [
    {
      id: 'qr-ordering',
      title: 'Guest QR & Pickup Ordering',
      subtitle: 'Zero app downloads. Modifiers, allergy notes & instant checkout.',
      iconName: 'QrCode',
    },
    {
      id: 'kitchen-board',
      title: 'Live Kitchen Display Board',
      subtitle: 'Color-coded prep timers from New to Firing to Ready on any screen.',
      iconName: 'Monitor',
    },
    {
      id: 'floor-pos',
      title: 'Waiter & Floor Mode',
      subtitle: 'Ring up table orders on any phone into the exact same kitchen queue.',
      iconName: 'Smartphone',
    },
    {
      id: 'global-ready',
      title: 'Multi-Branch & Global Tax',
      subtitle: 'Switch locations and configure VAT, GST, or US tax presets in seconds.',
      iconName: 'Globe',
    },
  ],
  targetAudience: [
    'Coffee Shops',
    'Independent Bistros',
    'Food Trucks',
    'Craft Breweries',
    'Cloud Kitchens',
  ],
  screenshots: [],
  cta: {
    headline: 'Serve every order on time.',
    buttonText: 'Start 45-Day Free Trial',
    subtext: '45 days free • $0 proprietary hardware • 0% per-order commission',
  },
  videoDurationSeconds: 45,
  fps: 30,
  language: 'en-US',
});
