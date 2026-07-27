// ── Member payments ───────────────────────────────────────────────────────
// Transaction history for the MyPayments page and DashboardHome activity feed.

export const memberPayments = [
  // July renewal
  {
    id: 1,
    invoiceNo: 'INV-2025-0182',
    date: '01 Jul 2025',
    plan: 'Pro Membership',
    amount: 2799,
    method: 'UPI',
    status: 'Paid',
  },
  // June renewal
  {
    id: 2,
    invoiceNo: 'INV-2025-0151',
    date: '01 Jun 2025',
    plan: 'Pro Membership',
    amount: 2799,
    method: 'Credit Card',
    status: 'Paid',
  },
  // May renewal
  {
    id: 3,
    invoiceNo: 'INV-2025-0119',
    date: '01 May 2025',
    plan: 'Basic Membership',
    amount: 1299,
    method: 'UPI',
    status: 'Paid',
  },
  // April renewal
  {
    id: 4,
    invoiceNo: 'INV-2025-0088',
    date: '01 Apr 2025',
    plan: 'Basic Membership',
    amount: 1299,
    method: 'Cash',
    status: 'Paid',
  },
  // Personal training add-on
  {
    id: 5,
    invoiceNo: 'INV-2025-0090',
    date: '05 Apr 2025',
    plan: 'PT Add-on (5 sessions)',
    amount: 2500,
    method: 'UPI',
    status: 'Paid',
  },
];
