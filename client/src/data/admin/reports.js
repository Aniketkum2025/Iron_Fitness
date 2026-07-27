// ── Admin · Reports ───────────────────────────────────────────────────────
// Aggregated figures for the Reports charts. Values are plain numbers so the
// inline SVG charts can scale them.

// Monthly revenue (₹, in thousands) — feeds the bar chart.
export const revenueByMonth = [
  { month: 'Feb', value: 620 },
  { month: 'Mar', value: 680 },
  { month: 'Apr', value: 710 },
  { month: 'May', value: 750 },
  { month: 'Jun', value: 790 },
  { month: 'Jul', value: 840 },
];

// New members per month — feeds the line chart.
export const memberGrowth = [
  { month: 'Feb', value: 82 },
  { month: 'Mar', value: 96 },
  { month: 'Apr', value: 74 },
  { month: 'May', value: 118 },
  { month: 'Jun', value: 104 },
  { month: 'Jul', value: 128 },
];

// Membership split — feeds the donut / distribution bars.
export const planDistribution = [
  {
    plan: 'Basic',
    members: 1580,
    color: '#64748b',
  },
  {
    plan: 'Pro',
    members: 2140,
    color: '#E02D00',
  },
  {
    plan: 'Elite',
    members: 792,
    color: '#f59e0b',
  },
];

// Headline report cards.
export const reportSummary = [
  // Total revenue
  {
    icon: 'wallet',
    value: '₹43.9L',
    label: 'Revenue (6 mo)',
    delta: '+18%',
    tone: 'success',
  },
  // New members
  {
    icon: 'userPlus',
    value: '602',
    label: 'New Members',
    delta: '+9%',
    tone: 'primary',
  },
  // Retention
  {
    icon: 'refresh',
    value: '87%',
    label: 'Retention Rate',
    delta: '+2%',
    tone: 'info',
  },
  // Avg revenue per member
  {
    icon: 'chart',
    value: '₹2,340',
    label: 'Avg. / Member',
    delta: '+4%',
    tone: 'warning',
  },
];
