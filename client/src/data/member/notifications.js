// ── Member notifications ──────────────────────────────────────────────────
// Alerts for the Notifications page and the Topbar bell.

export const memberNotifications = [
  // Renewal reminder
  {
    id: 1,
    type: 'warning',
    icon: 'crown',
    title: 'Membership expiring soon',
    text: 'Your Pro plan ends in 6 days. Renew now to keep uninterrupted access.',
    time: '2 hours ago',
    read: false,
  },
  // Payment receipt
  {
    id: 2,
    type: 'success',
    icon: 'card',
    title: 'Payment successful',
    text: 'We received ₹2,799 for your Pro membership renewal. Invoice INV-2025-0182.',
    time: '3 days ago',
    read: false,
  },
  // Class reminder
  {
    id: 3,
    type: 'info',
    icon: 'dumbbell',
    title: 'Class booked',
    text: 'You are booked for HIIT Circuit tomorrow at 7:00 AM with Ananya Verma.',
    time: '4 days ago',
    read: true,
  },
  // Attendance milestone
  {
    id: 4,
    type: 'info',
    icon: 'flame',
    title: '5-day streak!',
    text: 'You have trained 5 days in a row. Keep the momentum going.',
    time: '5 days ago',
    read: true,
  },
  // Announcement
  {
    id: 5,
    type: 'info',
    icon: 'bell',
    title: 'Holiday hours',
    text: 'The gym will open at 7 AM on 15 August for Independence Day.',
    time: '1 week ago',
    read: true,
  },
];

// Filter tabs on the Notifications page.
export const notificationFilters = ['All', 'Unread'];
