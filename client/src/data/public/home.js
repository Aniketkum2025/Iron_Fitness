// ── Home page content ─────────────────────────────────────────────────────
// Everything the Home sections render that isn't already owned by another
// domain (trainers, classes, plans, gallery live in their own files).

// Facilities showcase. `icon` is a Font Awesome class — OurFacilitiesCard
// renders it as an <i>, so keep the fa-* prefix.
export const facilities = [
  // Strength zone
  {
    id: 1,
    img: '/images/gallery/strength.jpg',
    title: 'Strength Zone',
    desc: 'Modern strength equipment for effective workouts.',
    icon: 'fa-solid fa-dumbbell',
    label: 'Strength Training',
    sub: 'Professional equipment',
  },
  // Cardio area
  {
    id: 2,
    img: '/images/gallery/cardio.jpg',
    title: 'Cardio Area',
    desc: 'Treadmills, cycles and rowing machines.',
    icon: 'fa-solid fa-heart-pulse',
    label: 'Cardio Fitness',
    sub: 'Improve endurance',
  },
  // Personal training
  {
    id: 3,
    img: '/images/gallery/personal-training.jpg',
    title: 'Personal Training',
    desc: 'Certified trainers for faster results.',
    icon: 'fa-solid fa-user',
    label: 'Expert Coaches',
    sub: 'One-to-one guidance',
  },
  // Yoga studio
  {
    id: 4,
    img: '/images/gallery/yoga.jpg',
    title: 'Yoga Studio',
    desc: 'Relaxation and flexibility training.',
    icon: 'fa-solid fa-spa',
    label: 'Mind & Body',
    sub: 'Daily yoga sessions',
  },
];

// "Why choose us" — Features section. `icon` here is an SVG Icon name.
export const features = [
  // Modern equipment
  {
    id: 1,
    icon: 'dumbbell',
    title: 'Modern Equipment',
    desc: 'Latest strength and cardio machines, serviced on a fixed monthly cycle.',
  },
  // Certified trainers
  {
    id: 2,
    icon: 'idCard',
    title: 'Certified Trainers',
    desc: 'Every coach is nationally certified with five or more years on the floor.',
  },
  // Always open
  {
    id: 3,
    icon: 'clock',
    title: 'Open 24×7',
    desc: 'Train on your schedule — early mornings, late nights, whenever suits you.',
  },
  // Nutrition support
  {
    id: 4,
    icon: 'heartPulse',
    title: 'Nutrition Support',
    desc: 'Practical diet plans built around Indian home food and your budget.',
  },
  // QR check-in
  {
    id: 5,
    icon: 'scan',
    title: 'QR Check-In',
    desc: 'Scan once at reception — no registers, no queues, no paperwork.',
  },
  // Safe hygienic
  {
    id: 6,
    icon: 'shield',
    title: 'Safe & Hygienic',
    desc: 'Sanitised floors, spotters on duty and a fully stocked first-aid station.',
  },
];

// Member reviews — Testimonials section.
export const testimonials = [
  // Strength member
  {
    id: 1,
    name: 'Aditya Rana',
    role: 'Member since 2021',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    quote:
      'I walked in unable to squat the bar. Fourteen months later I pulled 160 kg. The coaching here is the reason — they fix your form before they add weight.',
  },
  // Yoga member
  {
    id: 2,
    name: 'Neha Gupta',
    role: 'Member since 2023',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    quote:
      'The 6 AM yoga batch got me consistent for the first time in my life. Clean studio, no crowd, and Simran actually remembers where each person struggles.',
  },
  // Long-term member
  {
    id: 3,
    name: 'Mohit Chauhan',
    role: 'Member since 2019',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
    quote:
      'Been to four gyms in Noida. This is the only one where equipment is actually serviced and nobody pressures you into a personal training package you don’t need.',
  },
];

// Quick facts under the hero headline.
export const heroQuickFacts = [
  // Member count
  {
    icon: 'users',
    label: '4,500+ members',
  },
  // Always open
  {
    icon: 'clock',
    label: 'Open 24×7',
  },
  // Years running
  {
    icon: 'award',
    label: '12 years in Noida',
  },
];

// Animated trust numbers in the StatsCounter strip.
export const homeStats = [
  // Active members
  {
    icon: 'users',
    value: 4500,
    suffix: '+',
    label: 'Active Members',
  },
  // Expert trainers
  {
    icon: 'idCard',
    value: 25,
    suffix: '+',
    label: 'Expert Trainers',
  },
  // Years service
  {
    icon: 'award',
    value: 12,
    suffix: '',
    label: 'Years of Service',
  },
  // Weekly classes
  {
    icon: 'calendarCheck',
    value: 40,
    suffix: '+',
    label: 'Weekly Classes',
  },
];

// Feature tiles inside the Home "About" section.
export const homeAboutHighlights = [
  // Modern equipment
  {
    icon: 'dumbbell',
    title: 'Modern Equipment',
    sub: 'Latest Machines',
  },
  // Expert trainers
  {
    icon: 'idCard',
    title: 'Expert Trainers',
    sub: 'Certified Coaches',
  },
  // Always open
  {
    icon: 'clock',
    title: 'Open 24×7',
    sub: 'Flexible Timing',
  },
  // Healthy lifestyle
  {
    icon: 'heartPulse',
    title: 'Healthy Lifestyle',
    sub: 'Nutrition Support',
  },
];
