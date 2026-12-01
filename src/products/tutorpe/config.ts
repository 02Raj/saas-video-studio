import { validateProductConfig, type ProductConfig } from '../../config/productSchema';

export const tutorpeConfig: ProductConfig = validateProductConfig({
  id: 'tutorpe',
  name: 'TutorPe',
  tagline: 'Teach More. Manage Less.',
  description:
    'Smart coaching and fee management assistant for Indian tuition teachers, private tutors, and coaching institutes.',
  website: 'www.tutorpe.in',
  appUrl: 'app.tutorpe.in',
  brandColors: {
    background: '#09090B',
    surface: '#111114',
    surfaceElevated: '#18181B',
    border: 'rgba(255, 255, 255, 0.1)',
    textPrimary: '#FAFAFA',
    textSecondary: '#A1A1AA',
    accent: '#F59E0B',
    success: '#10B981',
    danger: '#EF4444',
  },
  features: [
    {
      id: 'students',
      title: 'Student Management',
      subtitle: 'Profiles, parent contacts & fee plans in one directory',
      iconName: 'Users',
    },
    {
      id: 'batches',
      title: 'Batch Management',
      subtitle: 'Organize classes by subject, timing & monthly fee',
      iconName: 'Layers',
    },
    {
      id: 'attendance',
      title: 'One-Tap Attendance',
      subtitle: 'Mark daily batch attendance in seconds from any device',
      iconName: 'CheckSquare',
    },
    {
      id: 'receipts',
      title: 'Digital PDF Receipts',
      subtitle: 'Generate & share branded fee receipts instantly',
      iconName: 'FileText',
    },
  ],
  targetAudience: [
    'Private tuition teachers',
    'Home tutors',
    'Coaching institutes',
    'Skill academies',
  ],
  screenshots: [
    // Illustrative UI mockups are rendered natively in React; add real PNG captures under public/assets/tutorpe/
  ],
  cta: {
    headline: 'Teach More. Manage Less.',
    buttonText: 'Get Started with TutorPe',
    subtext: 'Built for Indian tutors & coaching institutes',
  },
  videoDurationSeconds: 62,
  fps: 30,
  language: 'en-IN',
});
