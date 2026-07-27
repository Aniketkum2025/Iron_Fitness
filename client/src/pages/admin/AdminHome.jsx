import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import {
  adminActivity,
  adminQuickActions,
  adminStats,
  planDistribution,
  revenueByMonth,
} from '../../data/data.js';

const ACTIVITY_TONES = {
  primary: 'bg-[#E02D00]/15 text-[#E02D00]',
  success: 'bg-emerald-500/15 text-emerald-400',
  info: 'bg-sky-500/15 text-sky-400',
  warning: 'bg-amber-500/15 text-amber-400',
  danger: 'bg-red-500/15 text-red-400',
};

function AdminHome() {
  const maxRevenue = Math.max(...revenueByMonth.map((row) => row.value));
  const totalMembers = planDistribution.reduce((sum, row) => sum + row.members, 0);

  return (
    <div className="space-y-6">
      {/* KPI cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {adminStats.map((stat) => (
          <StatCard
            key={stat.label}
            icon={stat.icon}
            value={stat.value}
            label={stat.label}
            tone={stat.tone}
            hint={stat.delta}
          />
        ))}
      </section>

      {/* Quick actions */}
      <section className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {adminQuickActions.map((action) => (
          <Link
            key={action.label}
            to={action.to}
            className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
              <Icon name={action.icon} className="h-5 w-5" />
            </div>
            <span className="text-sm font-semibold text-white">{action.label}</span>
          </Link>
        ))}
      </section>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Revenue chart */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white">Revenue</h3>
              <p className="text-xs text-slate-400">Last 6 months (₹ thousands)</p>
            </div>
            <Link
              to="/admin/reports"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
            >
              Reports
              <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Bar chart */}
          <div className="flex h-48 items-end justify-between gap-3">
            {revenueByMonth.map((row) => (
              <div key={row.month} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="group relative w-full rounded-t-lg bg-gradient-to-t from-[#E02D00] to-orange-400 transition-all duration-500 hover:from-[#ff4d21]"
                    style={{ height: `${(row.value / maxRevenue) * 100}%` }}
                  >
                    <span className="absolute -top-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md bg-black/80 px-2 py-0.5 text-[10px] font-semibold text-white opacity-0 transition group-hover:opacity-100">
                      ₹{row.value}k
                    </span>
                  </div>
                </div>
                <span className="text-[11px] font-semibold text-slate-400">{row.month}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Plan distribution */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h3 className="font-bold text-white">Membership Split</h3>
          <p className="text-xs text-slate-400">{totalMembers.toLocaleString('en-IN')} members</p>

          <div className="mt-6 space-y-5">
            {planDistribution.map((row) => {
              const pct = Math.round((row.members / totalMembers) * 100);
              return (
                <div key={row.plan}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="flex items-center gap-2 font-semibold text-white">
                      <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: row.color }} />
                      {row.plan}
                    </span>
                    <span className="text-slate-400">{pct}%</span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${pct}%`, backgroundColor: row.color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Recent activity */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
        <h3 className="mb-5 font-bold text-white">Recent Activity</h3>
        <ul className="space-y-4">
          {adminActivity.map((item) => (
            <li key={item.id} className="flex items-start gap-3">
              <div className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${ACTIVITY_TONES[item.tone]}`}>
                <Icon name={item.icon} className="h-4 w-4" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-white">{item.text}</p>
                <p className="mt-0.5 text-[11px] text-slate-500">{item.time}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default AdminHome;
