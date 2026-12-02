import type { SceneTiming } from '../../utils/timing';

/**
 * 45-second OrderNFlow Marketing Explainer (1350 frames @ 30 FPS)
 * Cut points align with 120 BPM (0.5s/beat) background music.
 */
export const ORDERNFLOW_SCENES: SceneTiming[] = [
  { id: 'scene-1-hook', title: 'Hero Hook', startSec: 0, endSec: 6 },
  { id: 'scene-2-setup', title: 'Zero Hardware Setup', startSec: 6, endSec: 14 },
  { id: 'scene-3-guest-qr', title: 'Guest QR Ordering', startSec: 14, endSec: 23 },
  { id: 'scene-4-kitchen-kds', title: 'Live Kitchen Display', startSec: 23, endSec: 32 },
  { id: 'scene-5-team-global', title: 'Global & Multi-Branch', startSec: 32, endSec: 39 },
  { id: 'scene-6-cta', title: 'Start Free Trial CTA', startSec: 39, endSec: 45 },
];

export interface DemoMenuItem {
  id: string;
  name: string;
  modifier: string;
  price: string;
}

export interface DemoKitchenTicket {
  ticketNo: string;
  tableLabel: string;
  elapsed: string;
  status: 'new' | 'firing' | 'ready';
  items: string[];
}

export const DEMO_VENUE_NAME = 'Harbour & Rye (Demo)';

export const DEMO_GUEST_ITEMS: DemoMenuItem[] = [
  {
    id: 'm-1',
    name: 'Flat White',
    modifier: 'Oat Milk • Extra Shot',
    price: '$5.50',
  },
  {
    id: 'm-2',
    name: 'Avocado Sourdough',
    modifier: 'Poached Egg • Chili Flakes',
    price: '$12.00',
  },
  {
    id: 'm-3',
    name: 'Cardamom Croissant',
    modifier: 'Warmed',
    price: '$4.75',
  },
];

export const DEMO_KITCHEN_TICKETS: DemoKitchenTicket[] = [
  {
    ticketNo: '#104',
    tableLabel: 'Table 07',
    elapsed: '00:18',
    status: 'new',
    items: ['1× Flat White (Oat Milk)', '1× Avocado Sourdough', '1× Cardamom Croissant'],
  },
  {
    ticketNo: '#103',
    tableLabel: 'Table 03',
    elapsed: '04:42',
    status: 'firing',
    items: ['2× Shakshuka Skillet', '1× Iced Matcha Latte'],
  },
  {
    ticketNo: '#102',
    tableLabel: 'Pickup #19',
    elapsed: '07:15',
    status: 'ready',
    items: ['1× Rye Reuben Melt', '1× Cold Brew'],
  },
];
