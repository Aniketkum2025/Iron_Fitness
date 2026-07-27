import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import { adminAttendance, adminAttendanceStats } from '../../data/data.js';

const STATUS_STYLES = {
  'In Gym': 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Left: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
};

function Attendance() {
  return (
    <div className="space-y-6">
      {/* Stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {adminAttendanceStats.map((stat) => (
          <StatCard key={stat.label} icon={stat.icon} value={stat.value} label={stat.label} tone="primary" />
        ))}
      </section>

      {/* Scan CTA */}
      <section className="flex flex-col items-start justify-between gap-4 rounded-2xl border border-[#E02D00]/30 bg-[#E02D00]/[0.06] p-5 backdrop-blur-sm sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E02D00]/20 text-[#E02D00]">
            <Icon name="scan" className="h-5 w-5" />
          </div>
          <div>
            <p className="font-semibold text-white">Check in a member</p>
            <p className="text-sm text-slate-400">Open the reception scanner to log a QR check-in.</p>
          </div>
        </div>
        <Link
          to="/admin/scan"
          className="inline-flex items-center gap-2 rounded-lg bg-[#E02D00] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#ff4d21]"
        >
          <Icon name="scan" className="h-4 w-4" />
          Open Scanner
        </Link>
      </section>

      {/* Today's log */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:p-6">
        <h3 className="mb-4 font-bold text-white">Today&apos;s Check-ins</h3>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Member</th>
                <th className="pb-3 pr-4">Member ID</th>
                <th className="pb-3 pr-4">Plan</th>
                <th className="pb-3 pr-4">Check In</th>
                <th className="pb-3 pr-4">Check Out</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {adminAttendance.map((row) => (
                <tr key={row.id} className="text-sm transition hover:bg-white/5">
                  <td className="py-3 pr-4 font-semibold text-white">{row.member}</td>
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">{row.memberId}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-slate-300">
                      {row.plan}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-emerald-400">{row.checkIn}</td>
                  <td className="py-3 pr-4 text-slate-400">{row.checkOut}</td>
                  <td className="py-3">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[row.status]}`}>
                      {row.status === 'In Gym' && <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />}
                      {row.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Attendance;
