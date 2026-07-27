import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import { memberSubscription, plans, subscriptionHistory } from '../../data/data.js';

const STATUS_STYLES = {
  Active: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Expired: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
  Cancelled: 'border-red-500/40 bg-red-500/10 text-red-400',
};

function MySubscription() {
  const usedDays = memberSubscription.totalDays - memberSubscription.daysLeft;
  const progress = Math.round((usedDays / memberSubscription.totalDays) * 100);
  const currentPlan = plans.find((plan) => plan.name === memberSubscription.plan);
  const expiringSoon = memberSubscription.daysLeft <= 7;

  return (
    <div className="space-y-6">
      {/* Expiry warning */}
      {expiringSoon && (
        <div className="flex items-start gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 px-5 py-4">
          <Icon name="alert" className="mt-0.5 h-5 w-5 shrink-0 text-amber-400" />
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-300">
              Your plan expires in {memberSubscription.daysLeft} days
            </p>
            <p className="mt-0.5 text-sm text-amber-200/70">
              Renew now to keep uninterrupted access to the gym and classes.
            </p>
          </div>
        </div>
      )}

      {/* Current plan card */}
      <section className="relative overflow-hidden rounded-3xl border border-[#E02D00]/40 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.18),_transparent_55%)]" />

        <div className="relative z-10 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/20 text-[#E02D00]">
                <Icon name="crown" className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Current Plan
                </p>
                <h2 className="text-2xl font-black text-white">{memberSubscription.plan}</h2>
              </div>
              <span
                className={`ml-1 rounded-full border px-3 py-1 text-xs font-semibold ${
                  STATUS_STYLES[memberSubscription.status]
                }`}
              >
                {memberSubscription.status}
              </span>
            </div>

            <div className="mt-5 flex items-baseline gap-1.5">
              <span className="text-3xl font-extrabold text-white">
                ₹{memberSubscription.price.toLocaleString('en-IN')}
              </span>
              <span className="text-sm text-slate-400">/ {memberSubscription.cycle.toLowerCase()}</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-400">
              <span className="inline-flex items-center gap-2">
                <Icon name="calendar" className="h-4 w-4 text-[#E02D00]" />
                Started {memberSubscription.startDate}
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="calendarCheck" className="h-4 w-4 text-[#E02D00]" />
                Renews {memberSubscription.endDate}
              </span>
              <span className="inline-flex items-center gap-2">
                <Icon name="refresh" className="h-4 w-4 text-[#E02D00]" />
                Auto-renew {memberSubscription.autoRenew ? 'On' : 'Off'}
              </span>
            </div>
          </div>

          <div className="flex flex-col gap-3 lg:w-52">
            <Button to="/plans" icon="crown" iconPosition="left" fullWidth>
              Upgrade Plan
            </Button>
            <Button variant="ghost" icon="refresh" iconPosition="left" fullWidth>
              Renew Now
            </Button>
          </div>
        </div>

        {/* Progress bar */}
        <div className="relative z-10 mt-6">
          <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
            <span>{usedDays} days used</span>
            <span className="font-semibold text-[#E02D00]">{memberSubscription.daysLeft} days left</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E02D00] to-orange-400 transition-all duration-700"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </section>

      {/* Plan benefits */}
      {currentPlan && (
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
          <h3 className="text-lg font-bold text-white">What&apos;s Included</h3>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {currentPlan.features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 text-sm text-slate-300">
                <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                  <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                </span>
                {feature}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* History */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="mb-5 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">Subscription History</h3>
          <Link
            to="/dashboard/payments"
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
          >
            View payments
            <Icon name="arrowRight" className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[560px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Plan</th>
                <th className="pb-3 pr-4">Period</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {subscriptionHistory.map((row) => (
                <tr key={row.id} className="text-sm">
                  <td className="py-4 pr-4 font-semibold text-white">{row.plan}</td>
                  <td className="py-4 pr-4 text-slate-400">
                    {row.startDate} – {row.endDate}
                  </td>
                  <td className="py-4 pr-4 font-semibold text-white">
                    ₹{row.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-4">
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        STATUS_STYLES[row.status]
                      }`}
                    >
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

export default MySubscription;
