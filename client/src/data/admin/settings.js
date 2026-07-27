// ── Admin · Settings ──────────────────────────────────────────────────────
// Gym configuration shown on the Settings page.

// General gym details.
export const gymSettings = {
  name: 'Iron Fitness',
  tagline: 'Premium Gyms & Fitness Centres in Noida',
  email: 'info@ironfitness.com',
  phone: '+91 98765 43210',
  address: 'Sector 62, Noida, Uttar Pradesh 201309',
  openingHours: 'Mon–Sat: 5 AM–11 PM · Sun: 6 AM–10 PM',
  currency: 'INR (₹)',
  logo: '/images/logo/gym_logo.png',
};

// Settings navigation tabs.
export const settingsTabs = ['General', 'Notifications', 'Billing', 'Security'];

// Toggle preferences (Notifications tab).
export const settingsToggles = [
  // Renewal reminders
  {
    id: 'renewal',
    title: 'Renewal reminders',
    text: 'Email members 3 days before their plan expires.',
    enabled: true,
  },
  // Payment receipts
  {
    id: 'receipts',
    title: 'Payment receipts',
    text: 'Automatically email an invoice after every payment.',
    enabled: true,
  },
  // Check-in alerts
  {
    id: 'checkin',
    title: 'Daily check-in summary',
    text: 'Send the front desk a daily attendance digest.',
    enabled: false,
  },
  // Enquiry alerts
  {
    id: 'enquiry',
    title: 'Enquiry alerts',
    text: 'Notify admins when a new contact-form message arrives.',
    enabled: true,
  },
];
