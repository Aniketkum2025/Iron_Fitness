import { Link, NavLink } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

/**
 * Dashboard left sidebar — shared by the member and admin layouts.
 *
 * Props:
 *   links     — [{ to, label, icon, end? }]
 *   roleLabel — small caption under the logo (e.g. "Member Area")
 *   isOpen    — mobile drawer open state
 *   onClose   — called when a link is tapped or the backdrop is clicked
 */
function Sidebar({ links, roleLabel = 'Member Area', isOpen = false, onClose }) {
  return (
    <>
      {/* Mobile backdrop */}
      <div
        className={`fixed inset-0 z-40 bg-black/60 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-[#0a0a0a] transition-transform duration-300 lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-white/10 px-6">
          <Link to="/home" className="flex items-center">
            <img
              src="/images/logo/gym_logo.png"
              alt="Iron Fitness Logo"
              className="h-14 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:text-white lg:hidden"
          >
            <Icon name="close" className="h-4 w-4" />
          </button>
        </div>

        {/* Role caption */}
        <p className="px-6 pt-6 pb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-500">
          {roleLabel}
        </p>

        {/* Nav links */}
        <nav className="flex-1 space-y-1 overflow-y-auto px-4 pb-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-[#E02D00] text-white shadow-[0_8px_25px_rgba(224,45,0,.35)]'
                    : 'text-slate-400 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    name={link.icon}
                    className={`h-5 w-5 shrink-0 transition-colors ${
                      isActive ? 'text-white' : 'text-slate-500 group-hover:text-[#E02D00]'
                    }`}
                  />
                  {link.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Back to site */}
        <div className="border-t border-white/10 p-4">
          <Link
            to="/home"
            className="group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-slate-400 transition hover:bg-white/5 hover:text-white"
          >
            <Icon name="globe" className="h-5 w-5 shrink-0 text-slate-500 group-hover:text-[#E02D00]" />
            Back to Website
          </Link>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
