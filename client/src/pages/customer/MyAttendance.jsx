import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import {
  attendanceHeatmap,
  attendanceStats,
  attendanceWeekdays,
  memberAttendance,
} from '../../data/data.js';

function MyAttendance() {
  return (
    <div className="space-y-6">
      {/* Summary stats */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {attendanceStats.map((stat) => (
          <StatCard key={stat.label} icon={stat.icon} value={stat.value} label={stat.label} tone="primary" />
        ))}
      </section>

      {/* Heatmap */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-bold text-white">Check-in Activity</h3>
            <p className="mt-1 text-sm text-slate-400">Last 5 weeks</p>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span>Less</span>
            <span className="h-3 w-3 rounded-sm bg-white/10" />
            <span className="h-3 w-3 rounded-sm bg-[#E02D00]/40" />
            <span className="h-3 w-3 rounded-sm bg-[#E02D00]" />
            <span>More</span>
          </div>
        </div>

        <div className="flex gap-3">
          {/* Weekday labels */}
          <div className="flex flex-col gap-2 pt-1">
            {attendanceWeekdays.map((day, index) => (
              <span
                key={`wd-${index + 1}`}
                className="flex h-6 items-center text-[10px] font-semibold text-slate-500"
              >
                {day}
              </span>
            ))}
          </div>

          {/* Weeks */}
          <div className="flex gap-2 overflow-x-auto">
            {attendanceHeatmap.map((week, weekIndex) => (
              <div key={`week-${weekIndex + 1}`} className="flex flex-col gap-2">
                {week.map((trained, dayIndex) => (
                  <span
                    key={`d-${weekIndex}-${dayIndex}`}
                    className={`h-6 w-6 rounded-sm transition ${
                      trained ? 'bg-[#E02D00]' : 'bg-white/10'
                    }`}
                    title={trained ? 'Trained' : 'Rest day'}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History table */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <h3 className="mb-5 text-lg font-bold text-white">Recent Check-ins</h3>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Day</th>
                <th className="pb-3 pr-4">Check In</th>
                <th className="pb-3 pr-4">Check Out</th>
                <th className="pb-3">Duration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {memberAttendance.map((visit) => (
                <tr key={visit.id} className="text-sm transition hover:bg-white/5">
                  <td className="py-4 pr-4 font-semibold text-white">{visit.date}</td>
                  <td className="py-4 pr-4 text-slate-400">{visit.day}</td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-2 text-emerald-400">
                      <Icon name="arrowRight" className="h-4 w-4" />
                      {visit.checkIn}
                    </span>
                  </td>
                  <td className="py-4 pr-4">
                    <span className="inline-flex items-center gap-2 text-slate-300">
                      <Icon name="arrowLeft" className="h-4 w-4" />
                      {visit.checkOut}
                    </span>
                  </td>
                  <td className="py-4">
                    <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-white">
                      <Icon name="clock" className="h-3.5 w-3.5 text-[#E02D00]" />
                      {visit.duration}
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

export default MyAttendance;
