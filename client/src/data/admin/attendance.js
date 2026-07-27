// ── Admin · Attendance ────────────────────────────────────────────────────
// Today's floor check-ins for the Attendance records page and ScanPage feed.

// Summary cards.
export const adminAttendanceStats = [
  // Today total
  {
    icon: 'scan',
    value: '286',
    label: 'Check-ins Today',
  },
  // On the floor now
  {
    icon: 'users',
    value: '54',
    label: 'Currently In',
  },
  // Peak hour
  {
    icon: 'clock',
    value: '6–7 AM',
    label: 'Peak Hour',
  },
  // Weekly average
  {
    icon: 'chart',
    value: '271',
    label: 'Daily Average',
  },
];

// Today's check-in log.
export const adminAttendance = [
  // On the floor
  {
    id: 1,
    member: 'Sneha Reddy',
    memberId: 'IF-2025-0212',
    plan: 'Pro',
    checkIn: '6:02 AM',
    checkOut: '—',
    status: 'In Gym',
  },
  // On the floor
  {
    id: 2,
    member: 'Arjun Mehta',
    memberId: 'IF-2025-0140',
    plan: 'Elite',
    checkIn: '6:08 AM',
    checkOut: '—',
    status: 'In Gym',
  },
  // Completed
  {
    id: 3,
    member: 'Rahul Kumar',
    memberId: 'IF-2024-0182',
    plan: 'Pro',
    checkIn: '6:12 AM',
    checkOut: '7:45 AM',
    status: 'Left',
  },
  // Completed
  {
    id: 4,
    member: 'Isha Kapoor',
    memberId: 'IF-2025-0198',
    plan: 'Elite',
    checkIn: '6:20 AM',
    checkOut: '7:55 AM',
    status: 'Left',
  },
  // On the floor
  {
    id: 5,
    member: 'Rohan Das',
    memberId: 'IF-2025-0155',
    plan: 'Basic',
    checkIn: '6:35 AM',
    checkOut: '—',
    status: 'In Gym',
  },
  // Completed
  {
    id: 6,
    member: 'Karan Singh',
    memberId: 'IF-2025-0205',
    plan: 'Elite',
    checkIn: '7:01 AM',
    checkOut: '8:30 AM',
    status: 'Left',
  },
];
