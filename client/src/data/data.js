export const facilities = [
  {
    id: 1,
    img: '/images/gallery/strength.jpg',
    title: 'Strength Zone',
    desc: 'Modern strength equipment for effective workouts.',
    icon: 'fa-solid fa-dumbbell',
    label: 'Strength Training',
    sub: 'Professional equipment',
  },
  {
    id: 2,
    img: '/images/gallery/cardio.jpg',
    title: 'Cardio Area',
    desc: 'Treadmills, cycles and rowing machines.',
    icon: 'fa-solid fa-heart-pulse',
    label: 'Cardio Fitness',
    sub: 'Improve endurance',
  },
  {
    id: 3,
    img: '/images/gallery/personal-training.jpg',
    title: 'Personal Training',
    desc: 'Certified trainers for faster results.',
    icon: 'fa-solid fa-user',
    label: 'Expert Coaches',
    sub: 'One-to-one guidance',
  },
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

// Trainer roster — shared by the Trainers listing, TrainerDetail and the
// TrainersPreview section on Home.
export const specializations = [
  'All',
  'Strength',
  'Cardio',
  'CrossFit',
  'Yoga',
  'Boxing',
  'Nutrition',
];

export const trainers = [
  {
    id: 1,
    name: 'Rohit Sharma',
    role: 'Head Strength Coach',
    specialization: 'Strength',
    experience: 12,
    rating: 4.9,
    sessions: 3200,
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=800',
    bio: 'Powerlifting background with a decade of coaching compound lifts. Rohit rebuilt the strength floor at Iron Fitness and still runs the Saturday technique clinic.',
    certifications: ['NSCA-CSCS', 'IPF Level 2', 'First Aid & CPR'],
    availability: 'Mon–Sat · 6 AM – 12 PM',
  },
  {
    id: 2,
    name: 'Ananya Verma',
    role: 'Strength & Conditioning',
    specialization: 'CrossFit',
    experience: 8,
    rating: 4.8,
    sessions: 2100,
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=800',
    bio: 'Former state-level athlete who specialises in conditioning circuits and athletic performance for members training around a desk job.',
    certifications: ['CrossFit L2', 'ACE-CPT', 'Mobility Specialist'],
    availability: 'Mon–Fri · 5 AM – 11 AM',
  },
  {
    id: 3,
    name: 'Kabir Malhotra',
    role: 'Personal Training Lead',
    specialization: 'Strength',
    experience: 10,
    rating: 4.9,
    sessions: 2800,
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800',
    bio: 'Runs the one-to-one programme. Kabir builds progressive plans for beginners and has coached over 400 members through their first six months.',
    certifications: ['ACSM-CPT', 'Precision Nutrition L1'],
    availability: 'Mon–Sat · 4 PM – 10 PM',
  },
  {
    id: 4,
    name: 'Simran Kaur',
    role: 'Yoga & Mobility Coach',
    specialization: 'Yoga',
    experience: 9,
    rating: 5.0,
    sessions: 2400,
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800',
    bio: 'Leads the morning and evening yoga batches, with a focus on spine health and recovery work for members who lift heavy.',
    certifications: ['RYT-500', 'Yin Yoga Certified'],
    availability: 'Mon–Sun · 6 AM – 9 AM',
  },
  {
    id: 5,
    name: 'Arjun Nair',
    role: 'Boxing & Combat Coach',
    specialization: 'Boxing',
    experience: 7,
    rating: 4.7,
    sessions: 1600,
    img: 'https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=800',
    bio: 'National-level amateur boxer running pad work, footwork drills and the high-intensity combat conditioning batch.',
    certifications: ['Boxing India L1', 'Sports Conditioning'],
    availability: 'Tue–Sun · 6 PM – 10 PM',
  },
  {
    id: 6,
    name: 'Meera Iyer',
    role: 'Sports Nutritionist',
    specialization: 'Nutrition',
    experience: 6,
    rating: 4.8,
    sessions: 1900,
    img: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=800',
    bio: 'Builds practical diet plans around Indian home food — no imported supplements, no crash cuts. Handles all member nutrition consultations.',
    certifications: ['ISSN Sports Nutrition', 'MSc Dietetics'],
    availability: 'Mon–Fri · 10 AM – 6 PM',
  },
  {
    id: 7,
    name: 'Vikram Singh',
    role: 'Cardio & Endurance Coach',
    specialization: 'Cardio',
    experience: 5,
    rating: 4.6,
    sessions: 1300,
    img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800',
    bio: 'Marathon runner who programmes the endurance batches, treadmill intervals and the Sunday outdoor run group.',
    certifications: ['ACE-CPT', 'Endurance Coaching L1'],
    availability: 'Mon–Sat · 5 AM – 10 AM',
  },
  {
    id: 8,
    name: 'Priya Desai',
    role: 'Functional Fitness Coach',
    specialization: 'CrossFit',
    experience: 6,
    rating: 4.8,
    sessions: 1700,
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
    bio: 'Focuses on functional movement and injury-safe progressions, especially for members returning to training after a long break.',
    certifications: ['CrossFit L1', 'FMS Level 2'],
    availability: 'Mon–Sat · 7 AM – 2 PM',
  },
];

// Group classes / programs. `slots` drives both the listing cards and the
// weekly timetable on the Classes page — one source, two views.
export const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const classCategories = ['All', 'Strength', 'Cardio', 'CrossFit', 'Yoga', 'Boxing'];

export const classes = [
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

// Membership plans — shared by the Plans page, PricingPreview on Home and the
// admin ManagePlans screen. `durationDays` matches the MembershipPlan schema.
export const plans = [
  {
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

export const planFaqs = [
  {
    id: 1,
    question: 'Is there a joining or registration fee?',
    answer:
      'No. The price you see is the price you pay — there are no joining fees, no annual maintenance charges and no hidden add-ons.',
  },
  {
    id: 2,
    question: 'Can I freeze my membership?',
    answer:
      'Yes. Pro and Elite members can freeze their plan for up to 30 days per year for travel or medical reasons. Just raise the request from your dashboard.',
  },
  {
    id: 3,
    question: 'Do you offer a trial before I commit?',
    answer:
      'Every new visitor gets a free assessment and one full trial workout with a coach. No card details required.',
  },
  {
    id: 4,
    question: 'What payment methods do you accept?',
    answer:
      'UPI, all major credit and debit cards, net banking and cash at the reception. Online payments are processed securely through Razorpay.',
  },
  {
    id: 5,
    question: 'Can I upgrade my plan midway?',
    answer:
      'Yes. You only pay the difference, pro-rated for the days remaining on your current plan. Upgrades apply immediately.',
  },
];

// Gallery — grouped so the Gallery page can filter by zone.
export const galleryCategories = ['All', 'Strength', 'Cardio', 'Studio', 'Facility'];

export const galleryImages = [
  { id: 1, src: '/images/gallery/strength.jpg', title: 'Strength Zone', category: 'Strength' },
  { id: 2, src: '/images/gallery/cardio.jpg', title: 'Cardio Floor', category: 'Cardio' },
  {
    id: 3,
    src: '/images/gallery/personal-training.jpg',
    title: 'Personal Training',
    category: 'Facility',
  },
  { id: 4, src: '/images/gallery/yoga.jpg', title: 'Yoga Studio', category: 'Studio' },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200',
    title: 'Free Weights Rack',
    category: 'Strength',
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200',
    title: 'Main Training Floor',
    category: 'Facility',
  },
  {
    id: 7,
    src: 'https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200',
    title: 'Squat Racks',
    category: 'Strength',
  },
  {
    id: 8,
    src: 'https://images.unsplash.com/photo-1637430308606-86576d8fef31?w=1200',
    title: 'Treadmill Bay',
    category: 'Cardio',
  },
  {
    id: 9,
    src: 'https://images.unsplash.com/photo-1591258370814-01609b341790?w=1200',
    title: 'Functional Rig',
    category: 'Facility',
  },
  {
    id: 10,
    src: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=1200',
    title: 'Dumbbell Wall',
    category: 'Strength',
  },
  {
    id: 11,
    src: 'https://images.unsplash.com/photo-1552674605-db6ffd4facb5?w=1200',
    title: 'Group Class Studio',
    category: 'Studio',
  },
  {
    id: 12,
    src: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=1200',
    title: 'Spin Studio',
    category: 'Cardio',
  },
];

// Member reviews — Testimonials section on Home.
export const testimonials = [
  {
    id: 1,
    name: 'Aditya Rana',
    role: 'Member since 2021',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200',
    quote:
      'I walked in unable to squat the bar. Fourteen months later I pulled 160 kg. The coaching here is the reason — they fix your form before they add weight.',
  },
  {
    id: 2,
    name: 'Neha Gupta',
    role: 'Member since 2023',
    rating: 5,
    img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200',
    quote:
      'The 6 AM yoga batch got me consistent for the first time in my life. Clean studio, no crowd, and Simran actually remembers where each person struggles.',
  },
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

// "Why choose us" — Features section on Home.
export const features = [
  {
    id: 1,
    icon: 'dumbbell',
    title: 'Modern Equipment',
    desc: 'Latest strength and cardio machines, serviced on a fixed monthly cycle.',
  },
  {
    id: 2,
    icon: 'idCard',
    title: 'Certified Trainers',
    desc: 'Every coach is nationally certified with five or more years on the floor.',
  },
  {
    id: 3,
    icon: 'clock',
    title: 'Open 24×7',
    desc: 'Train on your schedule — early mornings, late nights, whenever suits you.',
  },
  {
    id: 4,
    icon: 'heartPulse',
    title: 'Nutrition Support',
    desc: 'Practical diet plans built around Indian home food and your budget.',
  },
  {
    id: 5,
    icon: 'scan',
    title: 'QR Check-In',
    desc: 'Scan once at reception — no registers, no queues, no paperwork.',
  },
  {
    id: 6,
    icon: 'shield',
    title: 'Safe & Hygienic',
    desc: 'Sanitised floors, spotters on duty and a fully stocked first-aid station.',
  },
];

export const Contacts = [
  {
    id: 1,
    icon: 'fa-solid fa-location-dot',
    title: 'Location',
    lines: ['Sector 62, Noida', 'Uttar Pradesh'],
  },
  {
    id: 2,
    icon: 'fa-solid fa-phone',
    title: 'Phone',
    lines: ['+91 98765 43210', '+91 91234 56789'],
  },
  {
    id: 3,
    icon: 'fa-regular fa-envelope', // or fa-solid fa-envelope
    title: 'Email',
    lines: ['info@ironfitness.com', 'support@ironfitness.com'],
    breakWords: true,
  },
  {
    id: 4,
    icon: 'fa-regular fa-clock', // or fa-solid fa-clock
    title: 'Hours',
    lines: ['Mon–Sat: 5 AM–11 PM', 'Sun: 6 AM–10 PM'],
  },
];
