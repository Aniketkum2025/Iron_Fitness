// ── Admin · Payments ──────────────────────────────────────────────────────
// All transactions for the Payments management table.

export const paymentStatusFilters = ['All', 'Paid', 'Pending', 'Refunded'];

export const adminPayments = [
  // Paid — UPI
  {
    id: 1,
    invoiceNo: 'INV-2025-0182',
    member: 'Rahul Kumar',
    date: '01 Jul 2025',
    amount: 2799,
    method: 'UPI',
    status: 'Paid',
  },
  // Paid — card
  {
    id: 2,
    invoiceNo: 'INV-2025-0181',
    member: 'Arjun Mehta',
    date: '18 Jun 2025',
    amount: 4499,
    method: 'Credit Card',
    status: 'Paid',
  },
  // Pending
  {
    id: 3,
    invoiceNo: 'INV-2025-0180',
    member: 'Sneha Reddy',
    date: '02 Jul 2025',
    amount: 2799,
    method: 'UPI',
    status: 'Pending',
  },
  // Paid — cash
  {
    id: 4,
    invoiceNo: 'INV-2025-0179',
    member: 'Rohan Das',
    date: '14 Jul 2025',
    amount: 1299,
    method: 'Cash',
    status: 'Paid',
  },
  // Refunded
  {
    id: 5,
    invoiceNo: 'INV-2025-0178',
    member: 'Vikram Rao',
    date: '10 Jul 2025',
    amount: 2799,
    method: 'Credit Card',
    status: 'Refunded',
  },
  // Paid — Elite
  {
    id: 6,
    invoiceNo: 'INV-2025-0177',
    member: 'Isha Kapoor',
    date: '30 Jun 2025',
    amount: 4499,
    method: 'UPI',
    status: 'Paid',
  },
  // Paid — Elite
  {
    id: 7,
    invoiceNo: 'INV-2025-0176',
    member: 'Karan Singh',
    date: '26 Jun 2025',
    amount: 4499,
    method: 'Debit Card',
    status: 'Paid',
  },
  // Pending
  {
    id: 8,
    invoiceNo: 'INV-2025-0175',
    member: 'Meera Joshi',
    date: '11 Jul 2025',
    amount: 1299,
    method: 'UPI',
    status: 'Pending',
  },
];
