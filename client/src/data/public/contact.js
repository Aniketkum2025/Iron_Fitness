// ── Contact ───────────────────────────────────────────────────────────────
// `Contacts` uses Font Awesome icon classes (rendered by ContactsCard as an
// <i>); the other arrays use SVG Icon names.

export const Contacts = [
  // Gym location
  {
    id: 1,
    icon: 'fa-solid fa-location-dot',
    title: 'Location',
    lines: ['Sector 62, Noida', 'Uttar Pradesh'],
  },
  // Phone numbers
  {
    id: 2,
    icon: 'fa-solid fa-phone',
    title: 'Phone',
    lines: ['+91 98765 43210', '+91 91234 56789'],
  },
  // Email addresses
  {
    id: 3,
    icon: 'fa-regular fa-envelope', // or fa-solid fa-envelope
    title: 'Email',
    lines: ['info@ironfitness.com', 'support@ironfitness.com'],
    breakWords: true,
  },
  // Opening hours
  {
    id: 4,
    icon: 'fa-regular fa-clock', // or fa-solid fa-clock
    title: 'Hours',
    lines: ['Mon–Sat: 5 AM–11 PM', 'Sun: 6 AM–10 PM'],
  },
];

// Subject options in the Contact enquiry form.
export const contactSubjects = [
  'Membership enquiry',
  'Personal training',
  'Group classes',
  'Corporate plans',
  'Something else',
];

// Opening-hours cards at the bottom of the Contact page.
export const openingHours = [
  // Weekday hours
  {
    icon: 'clock',
    title: 'Monday – Friday',
    text: '5:00 AM – 11:00 PM',
  },
  // Saturday hours
  {
    icon: 'clock',
    title: 'Saturday',
    text: '5:00 AM – 11:00 PM',
  },
  // Sunday hours
  {
    icon: 'clock',
    title: 'Sunday',
    text: '6:00 AM – 10:00 PM',
  },
];
