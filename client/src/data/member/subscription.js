// ── Member subscription ───────────────────────────────────────────────────
// Active plan + renewal history for the DashboardHome and MySubscription pages.

// Active subscription.
export const memberSubscription = {
  plan: 'Pro',
  price: 2799,
  cycle: 'Monthly',
  status: 'Active',
  startDate: '01 Jul 2025',
  endDate: '31 Jul 2025',
  daysLeft: 6,
  totalDays: 30,
  autoRenew: true,
};

// Past subscriptions (renewal history table).
export const subscriptionHistory = [
  // Current cycle
  {
    id: 1,
    plan: 'Pro',
    amount: 2799,
    startDate: '01 Jul 2025',
    endDate: '31 Jul 2025',
    status: 'Active',
  },
  // Previous cycle
  {
    id: 2,
    plan: 'Pro',
    amount: 2799,
    startDate: '01 Jun 2025',
    endDate: '30 Jun 2025',
    status: 'Expired',
  },
  // Earlier cycle
  {
    id: 3,
    plan: 'Basic',
    amount: 1299,
    startDate: '01 May 2025',
    endDate: '31 May 2025',
    status: 'Expired',
  },
];
