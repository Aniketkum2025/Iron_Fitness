// ── Member dashboard shell ────────────────────────────────────────────────
// Stats, quick actions, QR steps, security tips and the sidebar navigation
// for the member area.

// Quick stats on the dashboard home.
export const memberStats = [
  // Days remaining
  {
    icon: 'calendarCheck',
    value: '6',
    label: 'Days Left',
    tone: 'warning',
  },
  // Current plan
  {
    icon: 'crown',
    value: 'Pro',
    label: 'Current Plan',
    tone: 'primary',
  },
  // This month check-ins
  {
    icon: 'scan',
    value: '18',
    label: 'Check-ins (Jul)',
    tone: 'success',
  },
  // Attendance streak
  {
    icon: 'flame',
    value: '5',
    label: 'Day Streak',
    tone: 'primary',
  },
];

// Quick-action tiles on the dashboard home.
export const dashboardQuickActions = [
  // Show QR
  {
    to: '/dashboard/qr-code',
    icon: 'qr',
    label: 'Show QR Code',
  },
  // Renew plan
  {
    to: '/dashboard/subscription',
    icon: 'crown',
    label: 'Renew Plan',
  },
  // Payments
  {
    to: '/dashboard/payments',
    icon: 'card',
    label: 'Payments',
  },
  // Edit profile
  {
    to: '/dashboard/profile',
    icon: 'user',
    label: 'Edit Profile',
  },
];

// "How check-in works" steps on the MyQrCode page.
export const qrCheckinSteps = [
  // Open screen
  {
    icon: 'qr',
    title: 'Open this screen',
    text: 'Show your QR code at the reception desk.',
  },
  // Get scanned
  {
    icon: 'scan',
    title: 'Let them scan',
    text: 'The front-desk scanner reads your code in a second.',
  },
  // Checked in
  {
    icon: 'checkCircle',
    title: 'You’re checked in',
    text: 'Your attendance is logged automatically.',
  },
];

// Security tips on the ChangePassword page.
export const passwordSecurityTips = [
  'Use a password you don’t use anywhere else.',
  'Mix upper and lowercase letters, numbers and symbols.',
  'Never share your password with gym staff — they’ll never ask.',
];

// Left-sidebar navigation for the member area.
export const memberNavLinks = [
  // Overview
  {
    to: '/dashboard',
    label: 'Dashboard',
    icon: 'dashboard',
    end: true,
  },
  // Profile
  {
    to: '/dashboard/profile',
    label: 'My Profile',
    icon: 'user',
  },
  // Subscription
  {
    to: '/dashboard/subscription',
    label: 'My Subscription',
    icon: 'crown',
  },
  // Payments
  {
    to: '/dashboard/payments',
    label: 'Payments',
    icon: 'card',
  },
  // Attendance
  {
    to: '/dashboard/attendance',
    label: 'Attendance',
    icon: 'calendarCheck',
  },
  // QR check-in
  {
    to: '/dashboard/qr-code',
    label: 'My QR Code',
    icon: 'qr',
  },
  // Notifications
  {
    to: '/dashboard/notifications',
    label: 'Notifications',
    icon: 'bell',
  },
  // Change password
  {
    to: '/dashboard/change-password',
    label: 'Change Password',
    icon: 'key',
  },
];
