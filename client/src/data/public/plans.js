// ── Membership Plans ──────────────────────────────────────────────────────
// Shared by the Plans page, the PricingPreview section on Home, the Register
// plan picker and the admin ManagePlans screen. `durationDays` matches the
// MembershipPlan schema in the backend.

export const plans = [
  {
    // Basic plan
    id: 1,
    name: 'Basic',
    tagline: 'For casual gym-goers',
    icon: 'dumbbell',
    monthly: 1299,
    quarterly: 3499,
    yearly: 12999,
    durationDays: 30,
    popular: false,
    img: '/images/gallery/strength.jpg',
    features: [
      'Gym access (off-peak hours)',
      '2 group classes per week',
      'Locker facility',
      'Free fitness assessment',
    ],
    excluded: ['Personal training sessions', 'Nutrition guidance', '24×7 access'],
  },
  {
    // Pro plan
    id: 2,
    name: 'Pro',
    tagline: 'For regular fitness enthusiasts',
    icon: 'crown',
    monthly: 2799,
    quarterly: 7499,
    yearly: 27999,
    durationDays: 30,
    popular: true,
    img: '/images/gallery/cardio.jpg',
    features: [
      'Unlimited gym access',
      'Unlimited group classes',
      'Nutrition guidance',
      '1 personal training session / week',
      'Locker facility',
      'Guest pass — 1 per month',
    ],
    excluded: ['24×7 access'],
  },
  {
    // Elite plan
    id: 3,
    name: 'Elite',
    tagline: 'For serious, dedicated athletes',
    icon: 'bolt',
    monthly: 4499,
    quarterly: 11999,
    yearly: 44999,
    durationDays: 30,
    popular: false,
    img: '/images/gallery/personal-training.jpg',
    features: [
      'Unlimited gym access, 24×7',
      'Unlimited group classes',
      '3 personal training sessions / week',
      'Custom nutrition plan',
      'Recovery & physio support',
      'Locker facility',
      'Guest pass — 4 per month',
    ],
    excluded: [],
  },
];

// Billing-cycle toggle on the Plans page.
export const billingCycles = [
  // Monthly billing
  {
    id: 'monthly',
    label: 'Monthly',
    note: null,
  },
  // Quarterly billing
  {
    id: 'quarterly',
    label: 'Quarterly',
    note: 'Save 10%',
  },
  // Yearly billing
  {
    id: 'yearly',
    label: 'Yearly',
    note: 'Save 17%',
  },
];

// Feature comparison table — the three `values` align with plans[0..2].
// `true` renders a tick, `false` a cross, a string renders as-is.
export const planComparison = [
  // Gym access
  {
    label: 'Gym access',
    values: ['Off-peak', 'Unlimited', '24×7'],
  },
  // Group classes
  {
    label: 'Group classes',
    values: ['2 / week', 'Unlimited', 'Unlimited'],
  },
  // Personal training
  {
    label: 'Personal training',
    values: [false, '1 / week', '3 / week'],
  },
  // Nutrition guidance
  {
    label: 'Nutrition guidance',
    values: [false, true, 'Custom plan'],
  },
  // Recovery physio
  {
    label: 'Recovery & physio',
    values: [false, false, true],
  },
  // Locker facility
  {
    label: 'Locker facility',
    values: [true, true, true],
  },
  // Guest passes
  {
    label: 'Guest passes',
    values: [false, '1 / month', '4 / month'],
  },
  // Freeze membership
  {
    label: 'Freeze membership',
    values: [false, '30 days / yr', '30 days / yr'],
  },
];

export const planFaqs = [
  {
    // Joining fee
    id: 1,
    question: 'Is there a joining or registration fee?',
    answer:
      'No. The price you see is the price you pay — there are no joining fees, no annual maintenance charges and no hidden add-ons.',
  },
  {
    // Freeze membership
    id: 2,
    question: 'Can I freeze my membership?',
    answer:
      'Yes. Pro and Elite members can freeze their plan for up to 30 days per year for travel or medical reasons. Just raise the request from your dashboard.',
  },
  {
    // Free trial
    id: 3,
    question: 'Do you offer a trial before I commit?',
    answer:
      'Every new visitor gets a free assessment and one full trial workout with a coach. No card details required.',
  },
  {
    // Payment methods
    id: 4,
    question: 'What payment methods do you accept?',
    answer:
      'UPI, all major credit and debit cards, net banking and cash at the reception. Online payments are processed securely through Razorpay.',
  },
  {
    // Plan upgrade
    id: 5,
    question: 'Can I upgrade my plan midway?',
    answer:
      'Yes. You only pay the difference, pro-rated for the days remaining on your current plan. Upgrades apply immediately.',
  },
];
