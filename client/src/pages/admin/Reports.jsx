import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import { memberGrowth, planDistribution, reportSummary, revenueByMonth } from '../../data/data.js';

// Build an SVG polyline path for the member-growth line chart.
function buildLine(points, width, height, max) {
  const step = width / (points.length - 1);
  return points
    .map((point, index) => {
      const x = index * step;
      const y = height - (point.value / max) * height;
      return `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function Reports() {
  const maxRevenue = Math.max(...revenueByMonth.map((row) => row.value));
  const maxGrowth = Math.max(...memberGrowth.map((row) => row.value));
  const totalMembers = planDistribution.reduce((sum, row) => sum + row.members, 0);

  const lineW = 320;
  const lineH = 140;
  const linePath = buildLine(memberGrowth, lineW, lineH, maxGrowth);

  return (
    <div className="space-y-6">
      {/* Summary cards */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {reportSummary.map((stat) => (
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

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Revenue bar chart */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="font-bold text-white">Revenue</h3>
              <p className="text-xs text-slate-400">₹ thousands / month</p>
            </div>
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="download" className="h-3.5 w-3.5" />
              Export
            </button>
          </div>

          <div className="flex h-48 items-end justify-between gap-3">
            {revenueByMonth.map((row) => (
              <div key={row.month} className="flex flex-1 flex-col items-center gap-2">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className="group relative w-full rounded-t-lg bg-gradient-to-t from-[#E02D00] to-orange-400 transition-all duration-500"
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

        {/* Member growth line chart */}
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="mb-6">
            <h3 className="font-bold text-white">Member Growth</h3>
            <p className="text-xs text-slate-400">New members / month</p>
          </div>

          <div className="relative h-48">
            <svg viewBox={`0 0 ${lineW} ${lineH}`} className="h-full w-full overflow-visible" preserveAspectRatio="none">
              <defs>
                <linearGradient id="growthFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#E02D00" stopOpacity="0.35" />
                  <stop offset="100%" stopColor="#E02D00" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Area */}
              <path d={`${linePath} L${lineW},${lineH} L0,${lineH} Z`} fill="url(#growthFill)" />
              {/* Line */}
              <path d={linePath} fill="none" stroke="#E02D00" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              {/* Points */}
              {memberGrowth.map((point, index) => {
                const x = (lineW / (memberGrowth.length - 1)) * index;
                const y = lineH - (point.value / maxGrowth) * lineH;
                return <circle key={point.month} cx={x} cy={y} r="3.5" fill="#0a0a0a" stroke="#E02D00" strokeWidth="2" />;
              })}
            </svg>
          </div>

          <div className="mt-3 flex justify-between">
            {memberGrowth.map((row) => (
              <span key={row.month} className="text-[11px] font-semibold text-slate-400">
                {row.month}
              </span>
            ))}
          </div>
        </section>
      </div>

      {/* Plan distribution */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
        <h3 className="mb-6 font-bold text-white">Membership Distribution</h3>
        <div className="grid gap-6 sm:grid-cols-3">
          {planDistribution.map((row) => {
            const pct = Math.round((row.members / totalMembers) * 100);
            return (
              <div key={row.plan} className="rounded-2xl border border-white/10 bg-black/40 p-5">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 font-semibold text-white">
                    <span className="h-3 w-3 rounded-sm" style={{ backgroundColor: row.color }} />
                    {row.plan}
                  </span>
                  <span className="text-sm font-bold" style={{ color: row.color }}>
                    {pct}%
                  </span>
                </div>
                <p className="mt-3 text-2xl font-black text-white">{row.members.toLocaleString('en-IN')}</p>
                <p className="text-xs text-slate-400">members</p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full rounded-full" style={{ width: `${pct}%`, backgroundColor: row.color }} />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

export default Reports;
