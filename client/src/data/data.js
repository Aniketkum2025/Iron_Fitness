/**
 * Data barrel.
 *
 * Site content is grouped into folders by area:
 *
 *   data/
 *   ├── public/   — public website (home, about, trainers, classes, plans,
 *   │               gallery, contact, navigation, auth)
 *   ├── member/   — member dashboard (profile, subscription, payments,
 *   │               attendance, notifications, dashboard shell)
 *   ├── admin/    — admin dashboard (added in Step 3)
 *   ├── icons.js  — shared SVG icon geometry
 *   └── data.js   — this barrel
 *
 * Every folder file is re-exported here, so a component can import from the
 * barrel or straight from the source file — both work:
 *
 *   import { trainers } from '../../data/data.js';            // via the barrel
 *   import { trainers } from '../../data/public/trainers.js'; // from source
 */

// ── Public website ──
export * from './public/home.js';
export * from './public/about.js';
export * from './public/trainers.js';
export * from './public/classes.js';
export * from './public/plans.js';
export * from './public/gallery.js';
export * from './public/contact.js';
export * from './public/navigation.js';
export * from './public/auth.js';

// ── Member dashboard ──
export * from './member/profile.js';
export * from './member/subscription.js';
export * from './member/payments.js';
export * from './member/attendance.js';
export * from './member/notifications.js';
export * from './member/dashboard.js';

// ── Admin dashboard (Step 3) ──
export * from './admin/index.js';

// ── Shared ──
export * from './icons.js';
