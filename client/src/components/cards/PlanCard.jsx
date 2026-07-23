import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

const CYCLE_LABEL = {
  monthly: '/ month',
  quarterly: '/ quarter',
  yearly: '/ year',
};

/**
 * A single membership plan card.
 * Used on the Plans page, the PricingPreview section on Home and the member
 * MySubscription screen.
 */
function PlanCard({ plan, cycle = 'monthly', ctaLabel = 'Join Membership', ctaTo = '/register' }) {
  const { name, tagline, icon, features, excluded, popular, img } = plan;
  const price = plan[cycle];

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-500 hover:-translate-y-2 ${
        popular
          ? 'border-[#E02D00]/60 hover:shadow-[0_0_45px_rgba(224,45,0,.35)] xl:-mt-4'
          : 'border-white/10 hover:border-white/30'
      }`}
    >
      {/* Background image */}
      <img
        src={img}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/90 to-black/60" />

      {popular && (
        <>
          <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00]" />
          <span className="absolute right-0 top-5 rounded-l-full bg-[#E02D00] px-4 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
            Popular
          </span>
        </>
      )}

      <div className="relative flex h-full flex-col p-6 lg:p-7">
        <div
          className={`flex h-12 w-12 items-center justify-center rounded-full ${
            popular ? 'bg-[#E02D00]/20 text-[#E02D00]' : 'bg-white/10 text-white backdrop-blur-sm'
          }`}
        >
          <Icon name={icon} className="h-6 w-6" />
        </div>

        <h3 className="mt-4 text-xl font-bold text-white">{name}</h3>
        <p className="mt-1 text-xs text-slate-400">{tagline}</p>

        <div className="mt-5 flex items-baseline gap-1.5">
          <span className="text-3xl font-extrabold text-white lg:text-4xl">
            ₹{price.toLocaleString('en-IN')}
          </span>
          <span className="text-xs text-slate-400">{CYCLE_LABEL[cycle]}</span>
        </div>

        {/* Included */}
        <ul className="mt-6 space-y-2.5 text-sm">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-slate-300">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}

          {/* Not included */}
          {excluded?.map((feature) => (
            <li key={feature} className="flex items-start gap-2.5 text-slate-600 line-through">
              <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-white/5 text-slate-600">
                <Icon name="close" className="h-2.5 w-2.5" strokeWidth={3} />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        <Link
          to={ctaTo}
          className={`mt-auto flex items-center justify-center gap-2 rounded-lg py-3 text-sm font-semibold text-white transition-all duration-300 ${
            popular
              ? 'bg-[#E02D00] hover:bg-[#ff4b1f]'
              : 'border border-white/25 hover:border-[#E02D00] hover:bg-[#E02D00]'
          }`}
        >
          {ctaLabel}
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default PlanCard;
