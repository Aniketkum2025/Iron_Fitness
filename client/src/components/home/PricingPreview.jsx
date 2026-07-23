import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';
import PlanCard from '../cards/PlanCard.jsx';
import { plans } from '../../data/data.js';

// Membership preview on Home — the same PlanCard used on the Plans page.
function PricingPreview() {
  return (
    <section id="subscriptions" className="bg-black py-20 lg:py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Membership
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Choose The Plan That Fits Your{' '}
            <span className="text-[#E02D00]">Fitness Journey</span>
          </h2>
          <p className="mt-4 text-slate-400">
            No joining fee, no annual maintenance charge, no lock-in contract.
          </p>
        </div>

        {/* Plans */}
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} cycle="monthly" />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/plans"
            className="group inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
          >
            Compare All Plans
            <Icon
              name="arrowRight"
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

export default PricingPreview;
