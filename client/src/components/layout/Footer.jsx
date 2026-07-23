import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

const EXPLORE_LINKS = [
  { to: '/home', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/trainers', label: 'Our Trainers' },
  { to: '/classes', label: 'Classes' },
];

const MEMBERSHIP_LINKS = [
  { to: '/plans', label: 'Membership Plans' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/contact', label: 'Contact Us' },
  { to: '/register', label: 'Join Now' },
];

const ACCOUNT_LINKS = [
  { to: '/login', label: 'Member Login' },
  { to: '/dashboard', label: 'My Dashboard' },
  { to: '/dashboard/qr-code', label: 'My QR Code' },
  { to: '/forgot-password', label: 'Reset Password' },
];

const SOCIALS = [
  { name: 'facebook', label: 'Facebook' },
  { name: 'instagram', label: 'Instagram' },
  { name: 'youtube', label: 'YouTube' },
  { name: 'whatsapp', label: 'WhatsApp' },
];

const CONTACT_DETAILS = [
  { icon: 'mapPin', text: 'Sector 62, Noida, Uttar Pradesh 201309' },
  { icon: 'phone', text: '+91 98765 43210', href: 'tel:+919876543210' },
  { icon: 'mail', text: 'info@ironfitness.com', href: 'mailto:info@ironfitness.com' },
  { icon: 'clock', text: 'Mon–Sat: 5 AM–11 PM · Sun: 6 AM–10 PM' },
];

/* Renders one column of internal links */
function LinkColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-white">{title}</h3>
      <ul className="space-y-3 text-slate-400">
        {links.map((link) => (
          <li key={link.to}>
            <Link
              to={link.to}
              className="group inline-flex items-center gap-2 transition hover:text-white"
            >
              <Icon
                name="chevronRight"
                className="h-3 w-3 text-[#E02D00] opacity-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100"
              />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-white/5 bg-black text-slate-300">
      <div className="h-[3px] w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00]" />

      <div className="mx-auto max-w-screen-xl px-6 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="space-y-5">
            <Link to="/home" className="inline-flex items-center">
              <img
                src="/images/logo/gym_logo.png"
                alt="Iron Fitness Logo"
                className="h-24 w-auto object-contain"
              />
            </Link>

            <p className="max-w-sm leading-7 text-slate-400">
              Elite training spaces, expert coaches, 24/7 access and nutrition support in a modern
              gym environment — serving Noida since 2013.
            </p>

            <div className="flex items-center gap-3 pt-1">
              {SOCIALS.map((social) => (
                <a
                  key={social.name}
                  href="#"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                >
                  <Icon name={social.name} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          <LinkColumn title="Explore" links={EXPLORE_LINKS} />
          <LinkColumn title="Membership" links={MEMBERSHIP_LINKS} />

          {/* Contact */}
          <div>
            <h3 className="mb-5 text-sm font-semibold uppercase tracking-[0.18em] text-white">
              Get In Touch
            </h3>

            <ul className="space-y-4 text-slate-400">
              {CONTACT_DETAILS.map((detail) => (
                <li key={detail.text} className="flex items-start gap-3">
                  <Icon name={detail.icon} className="mt-0.5 h-4 w-4 shrink-0 text-[#E02D00]" />
                  {detail.href ? (
                    <a href={detail.href} className="transition hover:text-white">
                      {detail.text}
                    </a>
                  ) : (
                    <span>{detail.text}</span>
                  )}
                </li>
              ))}
            </ul>

            {/* Member account shortcuts */}
            <div className="mt-7 border-t border-white/10 pt-5">
              <h4 className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                Members
              </h4>
              <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-slate-400 xl:grid-cols-1">
                {ACCOUNT_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Join banner */}
        <div className="mt-14 flex flex-col items-center justify-between gap-5 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm md:flex-row lg:p-8">
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white lg:text-2xl">
              Ready to start? <span className="text-[#E02D00]">First session is free.</span>
            </h3>
            <p className="mt-1.5 text-sm text-slate-400">
              Free assessment and a full trial workout — no card required.
            </p>
          </div>

          <Link
            to="/register"
            className="group inline-flex shrink-0 items-center gap-3 rounded-lg bg-[#E02D00] px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
          >
            Join Now
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-sm text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Iron Fitness. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <a href="#" className="transition hover:text-white">
              Terms of Service
            </a>
            <a href="#" className="transition hover:text-white">
              Privacy Policy
            </a>
            <Link to="/" className="inline-flex items-center gap-1.5 transition hover:text-white">
              <Icon name="layers" className="h-3.5 w-3.5" />
              Design Showcase
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
