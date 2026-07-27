// ── Member attendance ─────────────────────────────────────────────────────
// Check-in log, summary cards and heatmap for the MyAttendance page.

// Check-in history.
export const memberAttendance = [
  // Thursday visit
  {
    id: 1,
    date: '24 Jul 2025',
    day: 'Thu',
    checkIn: '6:12 AM',
    checkOut: '7:45 AM',
    duration: '1h 33m',
  },
  // Wednesday visit
  {
    id: 2,
    date: '23 Jul 2025',
    day: 'Wed',
    checkIn: '6:20 AM',
    checkOut: '7:50 AM',
    duration: '1h 30m',
  },
  // Tuesday visit
  {
    id: 3,
    date: '22 Jul 2025',
    day: 'Tue',
    checkIn: '6:05 AM',
    checkOut: '7:40 AM',
    duration: '1h 35m',
  },
  // Monday visit
  {
    id: 4,
    date: '21 Jul 2025',
    day: 'Mon',
    checkIn: '6:15 AM',
    checkOut: '7:55 AM',
    duration: '1h 40m',
  },
  // Saturday visit
  {
    id: 5,
    date: '19 Jul 2025',
    day: 'Sat',
    checkIn: '8:02 AM',
    checkOut: '9:30 AM',
    duration: '1h 28m',
  },
  // Friday visit
  {
    id: 6,
    date: '18 Jul 2025',
    day: 'Fri',
    checkIn: '6:10 AM',
    checkOut: '7:35 AM',
    duration: '1h 25m',
  },
  // Thursday visit
  {
    id: 7,
    date: '17 Jul 2025',
    day: 'Thu',
    checkIn: '6:25 AM',
    checkOut: '8:00 AM',
    duration: '1h 35m',
  },
];

// Summary cards.
export const attendanceStats = [
  // This month
  {
    icon: 'calendarCheck',
    value: '18',
    label: 'This Month',
  },
  // Current streak
  {
    icon: 'flame',
    value: '5 days',
    label: 'Current Streak',
  },
  // Average duration
  {
    icon: 'clock',
    value: '1h 32m',
    label: 'Avg. Session',
  },
  // All time
  {
    icon: 'trophy',
    value: '214',
    label: 'Total Visits',
  },
];

// Weekday labels for the heatmap.
export const attendanceWeekdays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

// 5-week check-in heatmap — `true` = trained that day. Mock pattern; the real
// grid comes from attendance records.
export const attendanceHeatmap = [
  [true, true, false, true, true, false, true],
  [true, false, true, true, true, false, false],
  [true, true, true, false, true, true, false],
  [false, true, true, true, false, true, true],
  [true, true, true, false, true, false, false],
];
