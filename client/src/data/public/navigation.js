// ── Navigation ────────────────────────────────────────────────────────────
// Link sets for the public Navbar, Footer and the 404 page. Every `to` points
// at a real route in AppRoutes; every `icon` is an SVG Icon name.

// Public site top navigation.
export const navLinks = [
  // Landing page
  {
    to: '/home',
    label: 'Home',
    icon: 'home',
  },
  // About us
  {
    to: '/about',
    label: 'About',
    icon: 'info',
  },
  // Coach roster
  {
    to: '/trainers',
    label: 'Trainers',
    icon: 'users',
  },
  // Group classes
  {
    to: '/classes',
    label: 'Classes',
    icon: 'dumbbell',
  },
  // Membership pricing
  {
    to: '/plans',
    label: 'Plans',
    icon: 'crown',
  },
  // Photo gallery
  {
    to: '/gallery',
    label: 'Gallery',
    icon: 'image',
  },
  // Contact us
  {
    to: '/contact',
    label: 'Contact',
    icon: 'mail',
  },
];

// Footer — Explore column.
export const footerExplore = [
  // Landing page
  {
    to: '/home',
    label: 'Home',
  },
  // About us
  {
    to: '/about',
    label: 'About Us',
  },
  // Coach roster
  {
    to: '/trainers',
    label: 'Our Trainers',
  },
  // Group classes
  {
    to: '/classes',
    label: 'Classes',
  },
];

// Footer — Membership column.
export const footerMembership = [
  // Pricing plans
  {
    to: '/plans',
    label: 'Membership Plans',
  },
  // Photo gallery
  {
    to: '/gallery',
    label: 'Gallery',
  },
  // Contact us
  {
    to: '/contact',
    label: 'Contact Us',
  },
  // Sign up
  {
    to: '/register',
    label: 'Join Now',
  },
];

// Footer — member account shortcuts.
export const footerAccount = [
  // Member login
  {
    to: '/login',
    label: 'Member Login',
  },
  // Member dashboard
  {
    to: '/dashboard',
    label: 'My Dashboard',
  },
  // Check-in QR
  {
    to: '/dashboard/qr-code',
    label: 'My QR Code',
  },
  // Password reset
  {
    to: '/forgot-password',
    label: 'Reset Password',
  },
];

// Footer — contact details.
export const footerContact = [
  // Gym address
  {
    icon: 'mapPin',
    text: 'Sector 62, Noida, Uttar Pradesh 201309',
  },
  // Phone number
  {
    icon: 'phone',
    text: '+91 98765 43210',
    href: 'tel:+919876543210',
  },
  // Email address
  {
    icon: 'mail',
    text: 'info@ironfitness.com',
    href: 'mailto:info@ironfitness.com',
  },
  // Opening hours
  {
    icon: 'clock',
    text: 'Mon–Sat: 5 AM–11 PM · Sun: 6 AM–10 PM',
  },
];

// Social links (shared by Navbar/Footer/Contact). `name` is an SVG Icon name.
export const socialLinks = [
  // Facebook page
  {
    name: 'facebook',
    label: 'Facebook',
  },
  // Instagram profile
  {
    name: 'instagram',
    label: 'Instagram',
  },
  // YouTube channel
  {
    name: 'youtube',
    label: 'YouTube',
  },
  // WhatsApp chat
  {
    name: 'whatsapp',
    label: 'WhatsApp',
  },
];

// Quick links on the 404 page.
export const notFoundLinks = [
  // Back home
  {
    to: '/home',
    icon: 'home',
    label: 'Home',
    desc: 'Back to the start',
  },
  // Pricing plans
  {
    to: '/plans',
    icon: 'crown',
    label: 'Plans',
    desc: 'Membership pricing',
  },
  // Coach roster
  {
    to: '/trainers',
    icon: 'users',
    label: 'Trainers',
    desc: 'Meet the coaches',
  },
  // Contact us
  {
    to: '/contact',
    icon: 'mail',
    label: 'Contact',
    desc: 'Talk to the team',
  },
];
