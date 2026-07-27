import Icon from '../common/Icon.jsx';

/**
 * A single stat box for the member and admin dashboards.
 * `tone` colours the icon tile: primary (orange), success, warning, info.
 */
const TONES = {
  primary: 'bg-[#E02D00]/15 text-[#E02D00]',
  success: 'bg-emerald-500/15 text-emerald-400',
  warning: 'bg-amber-500/15 text-amber-400',
  info: 'bg-sky-500/15 text-sky-400',
};

function StatCard({ icon, value, label, tone = 'primary', hint }) {
  return (
    <div className="group rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60 lg:p-6">
      <div className="flex items-start justify-between gap-3">
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${TONES[tone] ?? TONES.primary}`}>
          <Icon name={icon} className="h-6 w-6" />
        </div>
        {hint && (
          <span className="rounded-full border border-white/10 bg-black/40 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
            {hint}
          </span>
        )}
      </div>

      <p className="mt-4 text-2xl font-black text-white lg:text-3xl">{value}</p>
      <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
        {label}
      </p>
    </div>
  );
}

export default StatCard;
