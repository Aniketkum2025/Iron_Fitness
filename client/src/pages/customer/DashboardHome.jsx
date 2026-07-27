import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import {
  dashboardQuickActions,
  memberAttendance,
  memberNotifications,
  memberPayments,
  memberProfile,
  memberStats,
  memberSubscription,
} from '../../data/data.js';

function DashboardHome() {
  const firstName = memberProfile.name.split(' ')[0];
  const usedDays = memberSubscription.totalDays - memberSubscription.daysLeft;
  const progress = Math.round((usedDays / memberSubscription.totalDays) * 100);
  const recentPayments = memberPayments.slice(0, 3);
  const recentVisits = memberAttendance.slice(0, 4);
  const latestNotifications = memberNotifications.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Welcome + membership status */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.18),_transparent_55%)]" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm text-slate-400">Welcome back,</p>
            <h2 className="mt-1 text-3xl font-black text-white lg:text-4xl">
              {firstName} <span className="text-[#E02D00]">👋</span>
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-slate-400">
              Your <span className="font-semibold text-white">{memberSubscription.plan}</span> plan is
              active with{' '}
              <span className="font-semibold text-[#E02D00]">
                {memberSubscription.daysLeft} days
              </span>{' '}
              remaining. Keep showing up.
            </p>

            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                to="/dashboard/qr-code"
                className="group inline-flex items-center gap-2 rounded-lg bg-[#E02D00] px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
              >
                <Icon name="qr" className="h-4 w-4" />
                Check In
              </Link>
              <Link
                to="/dashboard/subscription"
                className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
              >
                Renew Plan
              </Link>
            </div>
          </div>

          {/* Days-left ring */}
          <div className="flex shrink-0 items-center gap-5 rounded-2xl border border-white/10 bg-black/40 p-5">
            <div className="relative flex h-24 w-24 items-center justify-center">
              <svg viewBox="0 0 36 36" className="h-24 w-24 -rotate-90">
                <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="3" />
                <circle
                  cx="18"
                  cy="18"
                  r="15.9"
                  fill="none"
                  stroke="#E02D00"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeDasharray={`${progress}, 100`}
                />
              </svg>
              <div className="absolute text-center">
                <p className="text-xl font-black leading-none text-white">
                  {memberSubscription.daysLeft}
                </p>
                <p className="text-[9px] uppercase tracking-wider text-slate-400">days left</p>
              </div>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Billing cycle
              </p>
              <p className="mt-1 text-sm font-semibold text-white">{memberSubscription.endDate}</p>
              <p className="mt-2 text-xs text-slate-400">
                {usedDays} of {memberSubscription.totalDays} days used
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {memberStats.map((stat) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            tone={stat.tone}
          />
        ))}
      </section>

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {dashboardQuickActions.map((action) => (
          <Link
            key={action.to}
            to={action.to}
            className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-5 text-center backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
              <Icon name={action.icon} className="h-6 w-6" />
            </div>
            <span className="text-sm font-semibold text-white">{action.label}</span>
          </Link>
        ))}
      </section>

      {/* Two-column: payments + notifications */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Recent payments */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-white">Recent Payments</h3>
            <Link
              to="/dashboard/payments"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
            >
              View all
              <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="space-y-3">
            {recentPayments.map((payment) => (
              <li key={payment.id} className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-400">
                  <Icon name="check" className="h-5 w-5" strokeWidth={2.5} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-white">{payment.plan}</p>
                  <p className="text-xs text-slate-400">{payment.date} · {payment.method}</p>
                </div>
                <p className="shrink-0 text-sm font-bold text-white">
                  ₹{payment.amount.toLocaleString('en-IN')}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* Notifications */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="mb-5 flex items-center justify-between">
            <h3 className="font-bold text-white">Notifications</h3>
            <Link
              to="/dashboard/notifications"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
            >
              View all
              <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          <ul className="space-y-4">
            {latestNotifications.map((note) => (
              <li key={note.id} className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={note.icon} className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-white">{note.title}</p>
                  <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-slate-400">{note.text}</p>
                  <p className="mt-1 text-[11px] text-slate-500">{note.time}</p>
                </div>
                {!note.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#E02D00]" />}
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Recent attendance */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="font-bold text-white">Recent Check-ins</h3>
          <Link
            to="/dashboard/attendance"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
          >
            View all
            <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {recentVisits.map((visit) => (
            <div key={visit.id} className="rounded-xl border border-white/10 bg-black/40 p-4">
              <div className="flex items-center gap-2 text-[#E02D00]">
                <Icon name="calendarCheck" className="h-4 w-4" />
                <span className="text-xs font-semibold uppercase tracking-wider">{visit.day}</span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">{visit.date}</p>
              <p className="mt-1 text-xs text-slate-400">{visit.checkIn} – {visit.checkOut}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default DashboardHome;
