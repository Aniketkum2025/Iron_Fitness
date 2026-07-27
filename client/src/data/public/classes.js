// ── Classes & Programs ────────────────────────────────────────────────────
// `slots` drives both the listing cards and the weekly timetable on the
// Classes page — one source, two views. Classes reference coaches by
// `trainerId` against the trainers roster.

// Timetable day tabs.
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

// Filter chips on the Classes page.
export const classCategories = ['All', 'Strength', 'Cardio', 'CrossFit', 'Yoga', 'Boxing'];

// Tailwind class map for the intensity badge — shared by the Classes page
// and the ProgramsGrid section on Home so the colours stay consistent.
export const intensityStyles = {
  // Low — green
  Low: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  // Medium — amber
  Medium: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  // High — orange
  High: 'border-[#E02D00]/50 bg-[#E02D00]/10 text-[#E02D00]',
};

export const classes = [
  // Power lifting
  {
    id: 1,
    name: 'Power Lifting',
    category: 'Strength',
    level: 'Intermediate',
    duration: 60,
    capacity: 12,
    intensity: 'High',
    trainerId: 1,
    img: '/images/gallery/strength.jpg',
    desc: 'Squat, bench and deadlift technique with progressive overload programming and hands-on spotting.',
    slots: [
      { day: 'Mon', time: '6:00 AM' },
      { day: 'Wed', time: '6:00 AM' },
      { day: 'Fri', time: '6:00 AM' },
    ],
  },
  // HIIT circuit
  {
    id: 2,
    name: 'HIIT Circuit',
    category: 'CrossFit',
    level: 'All Levels',
    duration: 45,
    capacity: 20,
    intensity: 'High',
    trainerId: 2,
    img: '/images/gallery/cardio.jpg',
    desc: 'Short bursts of maximum effort with timed recovery — the fastest way to build conditioning.',
    slots: [
      { day: 'Tue', time: '7:00 AM' },
      { day: 'Thu', time: '7:00 AM' },
      { day: 'Sat', time: '8:00 AM' },
    ],
  },
  // Morning yoga
  {
    id: 3,
    name: 'Morning Yoga',
    category: 'Yoga',
    level: 'Beginner',
    duration: 60,
    capacity: 25,
    intensity: 'Low',
    trainerId: 4,
    img: '/images/gallery/yoga.jpg',
    desc: 'Breath-led flow focused on spine health, hip mobility and recovery for members who lift heavy.',
    slots: [
      { day: 'Mon', time: '6:30 AM' },
      { day: 'Wed', time: '6:30 AM' },
      { day: 'Fri', time: '6:30 AM' },
      { day: 'Sun', time: '7:00 AM' },
    ],
  },
  // Boxing conditioning
  {
    id: 4,
    name: 'Boxing Conditioning',
    category: 'Boxing',
    level: 'Intermediate',
    duration: 50,
    capacity: 16,
    intensity: 'High',
    trainerId: 5,
    img: '/images/gallery/personal-training.jpg',
    desc: 'Pad work, footwork drills and combination rounds that build real punching power and stamina.',
    slots: [
      { day: 'Tue', time: '7:00 PM' },
      { day: 'Thu', time: '7:00 PM' },
      { day: 'Sat', time: '6:00 PM' },
    ],
  },
  // Endurance running
  {
    id: 5,
    name: 'Endurance Run Club',
    category: 'Cardio',
    level: 'All Levels',
    duration: 75,
    capacity: 30,
    intensity: 'Medium',
    trainerId: 7,
    img: '/images/gallery/cardio.jpg',
    desc: 'Treadmill intervals through the week and an outdoor group run every Sunday morning.',
    slots: [
      { day: 'Wed', time: '5:30 AM' },
      { day: 'Sun', time: '6:00 AM' },
    ],
  },
  // Functional strength
  {
    id: 6,
    name: 'Functional Strength',
    category: 'CrossFit',
    level: 'Beginner',
    duration: 45,
    capacity: 18,
    intensity: 'Medium',
    trainerId: 8,
    img: '/images/gallery/strength.jpg',
    desc: 'Injury-safe movement patterns for members returning to training after a long break.',
    slots: [
      { day: 'Mon', time: '10:00 AM' },
      { day: 'Thu', time: '10:00 AM' },
    ],
  },
  // Evening strength
  {
    id: 7,
    name: 'Evening Strength',
    category: 'Strength',
    level: 'All Levels',
    duration: 60,
    capacity: 15,
    intensity: 'Medium',
    trainerId: 3,
    img: '/images/gallery/personal-training.jpg',
    desc: 'Structured hypertrophy blocks for members who train after work, with coached form checks.',
    slots: [
      { day: 'Mon', time: '7:00 PM' },
      { day: 'Wed', time: '7:00 PM' },
      { day: 'Fri', time: '7:00 PM' },
    ],
  },
  // Recovery yoga
  {
    id: 8,
    name: 'Yin & Recovery',
    category: 'Yoga',
    level: 'All Levels',
    duration: 45,
    capacity: 20,
    intensity: 'Low',
    trainerId: 4,
    img: '/images/gallery/yoga.jpg',
    desc: 'Long-hold stretching and guided breathing to flush out a heavy training week.',
    slots: [
      { day: 'Tue', time: '8:00 PM' },
      { day: 'Sat', time: '9:00 AM' },
    ],
  },
];
