import type { SceneTiming } from '../../utils/timing';

/**
 * 60-second TutorPe Explainer Timeline (1800 frames @ 30 FPS)
 */
export const TUTORPE_SCENES: SceneTiming[] = [
  { id: 'scene-1-hook', title: 'Emotional Hook', startSec: 0, endSec: 9.5 },
  { id: 'scene-2-problem', title: 'The Problem', startSec: 9.5, endSec: 17.0 },
  { id: 'scene-3-intro', title: 'Product Introduction', startSec: 17.0, endSec: 26.8 },
  { id: 'scene-4-fees', title: 'Fee Management', startSec: 26.8, endSec: 36.3 },
  { id: 'scene-5-whatsapp', title: 'WhatsApp Reminders', startSec: 36.3, endSec: 46.5 },
  { id: 'scene-6-all-in-one', title: 'Everything in One Place', startSec: 46.5, endSec: 55.0 },
  { id: 'scene-7-cta', title: 'Call to Action', startSec: 55.0, endSec: 62.0 },
];

export interface DemoStudentFee {
  id: string;
  studentName: string;
  batch: string;
  amount: number;
  dueLabel: string;
  status: 'paid' | 'pending' | 'overdue';
  parentPhone: string;
}

/**
 * Strictly fictional demonstration data for TutorPe UI mockups.
 */
export const DEMO_INSTITUTE_NAME = 'Aarav Coaching (Demo)';

export const DEMO_STUDENTS: DemoStudentFee[] = [
  {
    id: 'st-1',
    studentName: 'Aarav Verma',
    batch: 'Class 10 Maths • Morning',
    amount: 2500,
    dueLabel: 'Paid on 02 Dec',
    status: 'paid',
    parentPhone: '+91 98XXX XX104',
  },
  {
    id: 'st-2',
    studentName: 'Ananya Nair',
    batch: 'Class 12 Physics • Evening',
    amount: 3200,
    dueLabel: 'Due 5 days ago',
    status: 'overdue',
    parentPhone: '+91 98XXX XX482',
  },
  {
    id: 'st-3',
    studentName: 'Rohan Kulkarni',
    batch: 'Class 10 Science • Morning',
    amount: 2500,
    dueLabel: 'Due tomorrow',
    status: 'pending',
    parentPhone: '+91 97XXX XX219',
  },
  {
    id: 'st-4',
    studentName: 'Meera Iyer',
    batch: 'Class 12 Chemistry • Evening',
    amount: 3200,
    dueLabel: 'Paid on 01 Dec',
    status: 'paid',
    parentPhone: '+91 99XXX XX731',
  },
];

export const DEMO_WHATSAPP_REMINDER =
  'Namaste! Gentle reminder for Ananya Nair\'s December fee (₹3,200) for Class 12 Physics.\n\nPlease share confirmation once paid. Thank you!\n— Aarav Coaching';
