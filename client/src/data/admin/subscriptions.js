// ── Admin · Subscriptions ─────────────────────────────────────────────────
// Assigned member subscriptions for the Subscriptions management table.

export const subscriptionStatusFilters = ['All', 'Active', 'Expiring', 'Expired'];

export const adminSubscriptions = [
  // Active Pro
  {
    id: 1,
    member: 'Sneha Reddy',
    plan: 'Pro',
    amount: 2799,
    startDate: '02 Jul 2025',
    endDate: '01 Aug 2025',
    status: 'Active',
  },
  // Expiring soon
  {
    id: 2,
    member: 'Rahul Kumar',
    plan: 'Pro',
    amount: 2799,
    startDate: '01 Jul 2025',
    endDate: '31 Jul 2025',
    status: 'Expiring',
  },
  // Active Elite
  {
    id: 3,
    member: 'Arjun Mehta',
    plan: 'Elite',
    amount: 4499,
    startDate: '18 Jun 2025',
    endDate: '17 Jul 2025',
    status: 'Active',
  },
  // Expired
  {
    id: 4,
    member: 'Kavya Nair',
    plan: 'Basic',
    amount: 1299,
    startDate: '05 May 2025',
    endDate: '04 Jun 2025',
    status: 'Expired',
  },
  // Active Elite
  {
    id: 5,
    member: 'Isha Kapoor',
    plan: 'Elite',
    amount: 4499,
    startDate: '30 Jun 2025',
    endDate: '29 Jul 2025',
    status: 'Active',
  },
  // Active Basic
  {
    id: 6,
    member: 'Rohan Das',
    plan: 'Basic',
    amount: 1299,
    startDate: '14 Jul 2025',
    endDate: '13 Aug 2025',
    status: 'Active',
  },
  // Expiring soon
  {
    id: 7,
    member: 'Karan Singh',
    plan: 'Elite',
    amount: 4499,
    startDate: '26 Jun 2025',
    endDate: '30 Jul 2025',
    status: 'Expiring',
  },
];
