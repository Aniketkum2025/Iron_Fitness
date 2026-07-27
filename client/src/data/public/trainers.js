// ── Trainers ──────────────────────────────────────────────────────────────
// Coach roster shared by the Trainers listing, TrainerDetail and the
// TrainersPreview section on Home.

// Filter chips on the Trainers page.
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
    // Strength lead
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
    // Conditioning coach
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
    // Personal training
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
    // Yoga coach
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
    // Boxing coach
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
    // Nutrition expert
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
    // Cardio coach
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
    // Functional coach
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

// Stat strip on the Trainers listing page.
export const trainerHighlights = [
  // Coach count
  {
    icon: 'users',
    value: '25+',
    label: 'Certified Coaches',
  },
  // Sessions delivered
  {
    icon: 'trophy',
    value: '18k+',
    label: 'Sessions Delivered',
  },
  // Average rating
  {
    icon: 'sparkles',
    value: '4.8',
    label: 'Average Rating',
  },
  // Coaching hours
  {
    icon: 'clock',
    value: '5 AM–11 PM',
    label: 'Coaching Hours',
  },
];
