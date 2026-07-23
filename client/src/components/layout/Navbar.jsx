import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

// Every link points at a real page in src/pages/public/
const NAV_LINKS = [
  { to: '/home', label: 'Home', icon: 'home' },
  { to: '/about', label: 'About', icon: 'info' },
  { to: '/trainers', label: 'Trainers', icon: 'users' },
  { to: '/classes', label: 'Classes', icon: 'dumbbell' },
  { to: '/plans', label: 'Plans', icon: 'crown' },
  { to: '/gallery', label: 'Gallery', icon: 'image' },
  { to: '/contact', label: 'Contact', icon: 'mail' },
];

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 20);

  const closeMenu = () => setIsMenuOpen(false);

  // Lock background scroll while the mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMenuOpen ? 'hidden' : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  // Compact the bar once the page is scrolled
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 20);

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b text-white backdrop-blur-2xl transition-all duration-300 ${
        isScrolled ? 'border-white/10 bg-black/85' : 'border-white/5 bg-black/60'
      }`}
    >
      <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4 px-6 md:px-10">
        {/* Brand */}
        <Link to="/home" className="flex shrink-0 items-center" aria-label="Iron Fitness home">
          <img
            src="/images/logo/gym_logo.png"
            alt="Iron Fitness Logo"
            className={`object-contain transition-all duration-300 ${
              isScrolled ? 'h-14 md:h-16' : 'h-16 md:h-20'
            }`}
          />
        </Link>

        {/* Desktop navigation */}
        <nav className="hidden items-center gap-1 xl:flex">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `group relative flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold transition-all duration-300 ${
                  isActive ? 'text-[#E02D00]' : 'text-slate-100 hover:text-[#E02D00]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={link.icon} className="h-4 w-4" />
                  <span>{link.label}</span>

                  {/* Active / hover underline */}
                  <span
                    className={`absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-[#E02D00] transition-all duration-300 ${
                      isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Desktop actions */}
        <div className="hidden shrink-0 items-center gap-3 xl:flex">
          <Link
            to="/login"
            className="group inline-flex items-center gap-2 rounded-md border border-[#E53900] px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E53900]"
          >
            <Icon name="user" className="h-4 w-4" />
            Log in
          </Link>

          <Link
            to="/register"
            className="group inline-flex items-center gap-2 rounded-md bg-[#E53900] px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ff4d1a]"
          >
            Join Now
            <Icon
              name="arrowRight"
              className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] xl:hidden"
        >
          <Icon name={isMenuOpen ? 'close' : 'menu'} className="h-5 w-5" />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`overflow-hidden border-t border-white/10 bg-black/95 backdrop-blur-xl transition-all duration-300 xl:hidden ${
          isMenuOpen ? 'max-h-[85vh] overflow-y-auto opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="flex flex-col gap-1 px-5 py-5">
          {NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              onClick={closeMenu}
              className={({ isActive }) =>
                `flex items-center gap-4 rounded-lg px-4 py-3.5 text-base font-medium transition-all duration-300 ${
                  isActive
                    ? 'bg-[#E02D00]/15 text-[#E02D00]'
                    : 'text-white hover:bg-white/5 hover:text-[#E02D00]'
                }`
              }
            >
              <Icon name={link.icon} className="h-5 w-5 shrink-0" />
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-5">
          <Link
            to="/register"
            onClick={closeMenu}
            className="flex items-center justify-center gap-3 rounded-lg bg-[#E53900] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#ff4d1a]"
          >
            Join Now
            <Icon name="arrowRight" className="h-4 w-4" />
          </Link>

          <Link
            to="/login"
            onClick={closeMenu}
            className="flex items-center justify-center gap-3 rounded-lg border border-[#E53900] px-6 py-3 font-semibold text-white transition-all duration-300 hover:bg-[#E53900]"
          >
            <Icon name="user" className="h-4 w-4" />
            Log In
          </Link>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
