// ── Auth pages content ────────────────────────────────────────────────────

// Perks listed beside the Login form.
export const loginPerks = [
  'Track your membership and days remaining',
  'Download invoices and payment history',
  'Your personal QR code for gym check-in',
];

// Perks listed beside the Register form.
export const registerPerks = [
  'Free fitness assessment on your first visit',
  'No joining fee and no lock-in contract',
  'Cancel or upgrade your plan any time',
];

// "How it works" steps on the Forgot Password page.
export const forgotSteps = [
  // Enter email
  {
    icon: 'mail',
    title: 'Enter your email',
    text: 'Use the address on your membership.',
  },
  // Check inbox
  {
    icon: 'key',
    title: 'Check your inbox',
    text: 'We send a secure reset link, valid 30 minutes.',
  },
  // New password
  {
    icon: 'refresh',
    title: 'Set a new password',
    text: 'Pick a new one and log straight back in.',
  },
];

// Password strength meter — index 0..4 maps to the score from scorePassword().
// Shared by Register and ResetPassword so the meter looks identical.
export const passwordStrengthLevels = [
  // Too short
  {
    label: 'Too short',
    bar: 'w-1/12 bg-slate-600',
    text: 'text-slate-500',
  },
  // Weak password
  {
    label: 'Weak',
    bar: 'w-1/4 bg-red-500',
    text: 'text-red-400',
  },
  // Fair password
  {
    label: 'Fair',
    bar: 'w-2/4 bg-amber-500',
    text: 'text-amber-400',
  },
  // Good password
  {
    label: 'Good',
    bar: 'w-3/4 bg-[#E02D00]',
    text: 'text-[#E02D00]',
  },
  // Strong password
  {
    label: 'Strong',
    bar: 'w-full bg-emerald-500',
    text: 'text-emerald-400',
  },
];

// Live requirement checklist on the Reset Password page.
export const passwordRules = [
  // Minimum length
  {
    id: 'length',
    label: 'At least 8 characters',
    test: (value) => value.length >= 8,
  },
  // Letter case
  {
    id: 'case',
    label: 'Upper and lowercase letters',
    test: (value) => /[A-Z]/.test(value) && /[a-z]/.test(value),
  },
  // One number
  {
    id: 'number',
    label: 'At least one number',
    test: (value) => /\d/.test(value),
  },
];
