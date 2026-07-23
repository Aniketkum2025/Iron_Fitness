import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import PlanCard from '../../components/cards/PlanCard.jsx';
import { planFaqs, plans } from '../../data/data.js';

const CYCLES = [
  { id: 'monthly', label: 'Monthly', note: null },
  { id: 'quarterly', label: 'Quarterly', note: 'Save 10%' },
  { id: 'yearly', label: 'Yearly', note: 'Save 17%' },
];

// Rows for the comparison table — derived from what each plan includes.
const COMPARISON = [
  { label: 'Gym access', values: ['Off-peak', 'Unlimited', '24×7'] },
  { label: 'Group classes', values: ['2 / week', 'Unlimited', 'Unlimited'] },
  { label: 'Personal training', values: [false, '1 / week', '3 / week'] },
  { label: 'Nutrition guidance', values: [false, true, 'Custom plan'] },
  { label: 'Recovery & physio', values: [false, false, true] },
  { label: 'Locker facility', values: [true, true, true] },
  { label: 'Guest passes', values: [false, '1 / month', '4 / month'] },
  { label: 'Freeze membership', values: [false, '30 days / yr', '30 days / yr'] },
];

/* ------------------------------------------------------------------
   Comparison table cell — renders a tick, a cross or a text value
------------------------------------------------------------------ */
function ComparisonValue({ value }) {
  if (value === true) {
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
        <Icon name="check" className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    );
  }

  if (value === false) {
    return (
      <span className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-white/5 text-slate-600">
        <Icon name="close" className="h-3.5 w-3.5" strokeWidth={3} />
      </span>
    );
  }

  return <span className="text-sm font-semibold text-white">{value}</span>;
}

/* ------------------------------------------------------------------
   Accordion FAQ item
------------------------------------------------------------------ */
function FaqItem({ faq, isOpen, onToggle }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border backdrop-blur-sm transition-all duration-300 ${
        isOpen ? 'border-[#E02D00]/50 bg-white/5' : 'border-white/10 bg-white/5'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
      >
        <span className="font-semibold text-white">{faq.question}</span>
        <span
          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
            isOpen
              ? 'rotate-180 border-[#E02D00] bg-[#E02D00] text-white'
              : 'border-white/15 text-slate-400'
          }`}
        >
          <Icon name="chevronDown" className="h-4 w-4" />
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-6 pb-5 leading-7 text-slate-400">{faq.answer}</p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   PLANS PAGE
------------------------------------------------------------------ */
function Plans() {
  const [cycle, setCycle] = useState('monthly');
  const [openFaq, setOpenFaq] = useState(planFaqs[0].id);

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src="/images/hero/back_banner.png" className="h-full w-full object-cover" alt="" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-[#5c1806]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.22),_transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-44">
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Link to="/home" className="transition hover:text-white">
              Home
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <span className="text-[#E02D00]">Plans</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Membership
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            One Price. <span className="text-[#E02D00]">No Surprises.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            No joining fee, no annual maintenance charge, no lock-in contract. Pick the plan that
            matches how often you actually train.
          </p>
        </div>
      </section>

      {/* ============================= PRICING ============================ */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Billing cycle toggle */}
          <div className="flex justify-center">
            <div className="inline-flex flex-wrap justify-center gap-1 rounded-full border border-white/10 bg-white/5 p-1.5 backdrop-blur-sm">
              {CYCLES.map((option) => {
                const isActive = option.id === cycle;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setCycle(option.id)}
                    aria-pressed={isActive}
                    className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'bg-[#E02D00] text-white'
                        : 'text-slate-300 hover:bg-white/5 hover:text-white'
                    }`}
                  >
                    {option.label}
                    {option.note && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase ${
                          isActive ? 'bg-black/25 text-white' : 'bg-[#E02D00]/20 text-[#E02D00]'
                        }`}
                      >
                        {option.note}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Plan cards */}
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {plans.map((plan) => (
              <PlanCard key={plan.id} plan={plan} cycle={cycle} />
            ))}
          </div>

          {/* Reassurance strip */}
          <div className="mt-12 grid gap-5 sm:grid-cols-3">
            {[
              { icon: 'shield', title: 'No lock-in', text: 'Cancel any time — no exit penalty.' },
              { icon: 'refresh', title: 'Free upgrade', text: 'Move up a tier, pay only the difference.' },
              { icon: 'heartPulse', title: 'Free trial', text: 'One full workout before you decide.' },
            ].map((item) => (
              <div
                key={item.title}
                className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================== COMPARISON =========================== */}
      <section className="relative overflow-hidden bg-black py-16 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(224,45,0,0.12),_transparent_45%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Compare
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              What&apos;s In <span className="text-[#E02D00]">Each Plan</span>
            </h2>
          </div>

          {/* Horizontally scrollable on small screens */}
          <div className="overflow-x-auto rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
            <table className="w-full min-w-[640px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="px-6 py-5 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    Feature
                  </th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="px-6 py-5 text-center">
                      <span
                        className={`text-base font-bold ${
                          plan.popular ? 'text-[#E02D00]' : 'text-white'
                        }`}
                      >
                        {plan.name}
                      </span>
                      {plan.popular && (
                        <span className="ml-2 rounded-full bg-[#E02D00] px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                          Popular
                        </span>
                      )}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody className="divide-y divide-white/10">
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="transition hover:bg-white/5">
                    <td className="px-6 py-4 text-sm text-slate-300">{row.label}</td>
                    {row.values.map((value, index) => (
                      <td key={plans[index].id} className="px-6 py-4 text-center">
                        <ComparisonValue value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-center text-xs text-slate-500 lg:hidden">
            Scroll the table sideways to compare all plans
          </p>
        </div>
      </section>

      {/* ============================== FAQ =============================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              FAQ
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Questions Before <span className="text-[#E02D00]">You Join</span>
            </h2>
          </div>

          <div className="space-y-3">
            {planFaqs.map((faq) => (
              <FaqItem
                key={faq.id}
                faq={faq}
                isOpen={openFaq === faq.id}
                onToggle={() => setOpenFaq(openFaq === faq.id ? null : faq.id)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* =============================== CTA ============================== */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/strength.jpg"
            className="h-full w-full object-cover opacity-30"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.25),_transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Still Deciding? <span className="text-[#E02D00]">Train Free First.</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Come in for a free assessment and a full trial workout. Decide on the plan afterwards.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E02D00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              Join Now
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="phone" className="h-4 w-4" />
              Talk To Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Plans;
