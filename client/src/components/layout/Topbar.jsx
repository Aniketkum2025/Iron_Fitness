import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

/**
 * Dashboard top bar — shared by the member and admin layouts.
 *
 * Props:
 *   title        — current page heading
 *   subtitle     — optional caption under the title
 *   user         — { name, email, avatar, role? }
 *   roleLabel    — caption under the user's name (e.g. "Member", "Admin")
 *   unreadCount  — notification badge count
 *   notificationsTo — route for the bell
 *   menuItems    — dropdown links [{ to, icon, label, danger? }]
 *   onMenuClick  — opens the mobile sidebar
 */
const MEMBER_MENU = [
  { to: '/dashboard/profile', icon: 'user', label: 'My Profile' },
  { to: '/dashboard/change-password', icon: 'key', label: 'Change Password' },
  { to: '/login', icon: 'logout', label: 'Log Out', danger: true },
];

function Topbar({
  title,
  subtitle,
  user,
  roleLabel = 'Member',
  unreadCount = 0,
  notificationsTo = '/dashboard/notifications',
  menuItems = MEMBER_MENU,
  onMenuClick,
}) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-black/70 backdrop-blur-2xl">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left — menu + title */}
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open menu"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] lg:hidden"
          >
            <Icon name="menu" className="h-5 w-5" />
          </button>

          <div className="min-w-0">
            <h1 className="truncate text-lg font-bold text-white sm:text-xl">{title}</h1>
            {subtitle && <p className="truncate text-xs text-slate-400">{subtitle}</p>}
          </div>
        </div>

        {/* Right — actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Notifications */}
          <Link
            to={notificationsTo}
            aria-label="Notifications"
            className="relative flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition hover:border-[#E02D00] hover:text-white"
          >
            <Icon name="bell" className="h-5 w-5" />
            {unreadCount > 0 && (
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-[#E02D00] px-1 text-[10px] font-bold text-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Link>

          {/* User dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 py-1.5 pl-1.5 pr-2 transition hover:border-[#E02D00] sm:pr-3"
            >
              <img
                src={user.avatar}
                alt={user.name}
                className="h-8 w-8 rounded-lg object-cover"
              />
              <span className="hidden text-left sm:block">
                <span className="block text-sm font-semibold leading-tight text-white">
                  {user.name}
                </span>
                <span className="block text-[11px] leading-tight text-slate-400">{roleLabel}</span>
              </span>
              <Icon name="chevronDown" className="hidden h-4 w-4 text-slate-400 sm:block" />
            </button>

            {/* Dropdown */}
            {menuOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuOpen(false)} aria-hidden="true" />
                <div className="absolute right-0 z-20 mt-2 w-56 overflow-hidden rounded-2xl border border-white/10 bg-[#0a0a0a] shadow-2xl">
                  <div className="border-b border-white/10 p-4">
                    <p className="truncate text-sm font-semibold text-white">{user.name}</p>
                    <p className="truncate text-xs text-slate-400">{user.email}</p>
                  </div>
                  <div className="p-2">
                    {menuItems.map((item) => (
                      <Link
                        key={item.label}
                        to={item.to}
                        onClick={() => setMenuOpen(false)}
                        className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition ${
                          item.danger
                            ? 'text-red-400 hover:bg-red-500/10'
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        <Icon name={item.icon} className="h-4 w-4" />
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
