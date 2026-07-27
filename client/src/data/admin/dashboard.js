// ── Admin dashboard shell ─────────────────────────────────────────────────
// Signed-in operator, sidebar navigation and the AdminHome overview data.

// The logged-in admin (Topbar + sidebar).
export const adminProfile = {
  name: 'Priya Menon',
  email: 'admin@ironfitness.com',
  role: 'Gym Manager',
  avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200',
};

// Left-sidebar navigation for the admin area.
export const adminNavLinks = [
  // Overview
  {
    to: '/admin',
    label: 'Overview',
    icon: 'dashboard',
    end: true,
  },
  // Members
  {
    to: '/admin/members',
    label: 'Members',
    icon: 'users',
  },
  // Trainers
  {
    to: '/admin/trainers',
    label: 'Trainers',
    icon: 'idCard',
  },
  // Plans
  {
    to: '/admin/plans',
    label: 'Manage Plans',
    icon: 'crown',
  },
  // Subscriptions
  {
    to: '/admin/subscriptions',
    label: 'Subscriptions',
    icon: 'list',
  },
  // Payments
  {
    to: '/admin/payments',
    label: 'Payments',
    icon: 'card',
  },
  // Invoices
  {
    to: '/admin/invoices',
    label: 'Invoices',
    icon: 'receipt',
  },
  // Attendance
  {
    to: '/admin/attendance',
    label: 'Attendance',
    icon: 'calendarCheck',
  },
  // Scan
  {
    to: '/admin/scan',
    label: 'Scan Check-in',
    icon: 'scan',
  },
  // Messages
  {
    to: '/admin/messages',
    label: 'Messages',
    icon: 'message',
  },
  // Reports
  {
    to: '/admin/reports',
    label: 'Reports',
    icon: 'chart',
  },
  // Settings
  {
    to: '/admin/settings',
    label: 'Settings',
    icon: 'settings',
  },
];

// Top KPI cards on the admin overview.
export const adminStats = [
  // Total members
  {
    icon: 'users',
    value: '4,512',
    label: 'Total Members',
    delta: '+128 this month',
    tone: 'primary',
  },
  // Monthly revenue
  {
    icon: 'wallet',
    value: '₹8.4L',
    label: 'Revenue (Jul)',
    delta: '+12% vs Jun',
    tone: 'success',
  },
  // Today's check-ins
  {
    icon: 'scan',
    value: '286',
    label: 'Check-ins Today',
    delta: 'Live',
    tone: 'info',
  },
  // Active trainers
  {
    icon: 'idCard',
    value: '25',
    label: 'Active Trainers',
    delta: '3 on leave',
    tone: 'warning',
  },
];

// Quick links on the admin overview.
export const adminQuickActions = [
  // Add member
  {
    to: '/admin/members',
    icon: 'userPlus',
    label: 'Add Member',
  },
  // Scan check-in
  {
    to: '/admin/scan',
    icon: 'scan',
    label: 'Scan Check-in',
  },
  // New plan
  {
    to: '/admin/plans',
    icon: 'crown',
    label: 'Manage Plans',
  },
  // View reports
  {
    to: '/admin/reports',
    icon: 'chart',
    label: 'View Reports',
  },
];

// Recent activity feed on the overview.
export const adminActivity = [
  // New signup
  {
    id: 1,
    icon: 'userPlus',
    tone: 'success',
    text: 'Sneha Reddy joined on the Pro plan',
    time: '12 min ago',
  },
  // Payment received
  {
    id: 2,
    icon: 'card',
    tone: 'primary',
    text: '₹4,499 Elite renewal from Arjun Mehta',
    time: '35 min ago',
  },
  // Check-in spike
  {
    id: 3,
    icon: 'scan',
    tone: 'info',
    text: '48 check-ins in the last hour',
    time: '1 hour ago',
  },
  // Enquiry
  {
    id: 4,
    icon: 'message',
    tone: 'warning',
    text: 'New enquiry from the contact form',
    time: '2 hours ago',
  },
  // Cancellation
  {
    id: 5,
    icon: 'alert',
    tone: 'danger',
    text: 'Vikram Rao cancelled auto-renew',
    time: '3 hours ago',
  },
];
