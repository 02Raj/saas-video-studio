import { validateProductConfig, type ProductConfig } from '../../config/productSchema';

/**
 * Placeholder product configuration demonstrating how additional SaaS products
 * plug into the same video studio schema and reusable components.
 */
export const runmypgConfig: ProductConfig = validateProductConfig({
  id: 'runmypg',
  name: 'RunMyPG',
  tagline: 'Smart PG & Hostel Management.',
  description:
    'Manage beds, monthly rent collection, tenant KYC, and maintenance requests for PGs and hostels.',
  website: 'www.runmypg.in',
  brandColors: {
    background: '#09090B',
    surface: '#111114',
    surfaceElevated: '#18181B',
    border: 'rgba(255, 255, 255, 0.1)',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    accent: '#38BDF8',
    success: '#10B981',
    danger: '#EF4444',
  },
  features: [
    {
      id: 'beds',
      title: 'Bed & Room Inventory',
      subtitle: 'Track vacant and occupied beds across floors',
      iconName: 'Bed',
    },
    {
      id: 'rent',
      title: 'Rent Tracking',
      subtitle: 'Monitor monthly rent dues and payment history',
      iconName: 'Wallet',
    },
  ],
  targetAudience: ['PG owners', 'Hostel operators', 'Co-living managers'],
  screenshots: [],
  cta: {
    headline: 'Run Your PG Effortlessly.',
    buttonText: 'Explore RunMyPG',
  },
  videoDurationSeconds: 45,
  fps: 30,
  language: 'en-IN',
});
