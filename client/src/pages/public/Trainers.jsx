import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import TrainerCard from '../../components/cards/TrainerCard.jsx';
import { specializations, trainers } from '../../data/data.js';

const HIGHLIGHTS = [
  { icon: 'users', value: '25+', label: 'Certified Coaches' },
  { icon: 'trophy', value: '18k+', label: 'Sessions Delivered' },
  { icon: 'sparkles', value: '4.8', label: 'Average Rating' },
  { icon: 'clock', value: '5 AM–11 PM', label: 'Coaching Hours' },
];

function Trainers() {
  const [activeSpec, setActiveSpec] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();

    return trainers.filter((trainer) => {
      const matchesSpec = activeSpec === 'All' || trainer.specialization === activeSpec;
      const matchesQuery =
        !term ||
        trainer.name.toLowerCase().includes(term) ||
        trainer.role.toLowerCase().includes(term) ||
        trainer.specialization.toLowerCase().includes(term);

      return matchesSpec && matchesQuery;
    });
  }, [activeSpec, query]);

  const resetFilters = () => {
    setActiveSpec('All');
    setQuery('');
  };

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/personal-training.jpg"
            className="h-full w-full object-cover"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/80" />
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
            <span className="text-[#E02D00]">Trainers</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Our Trainers
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            Coaches Who Train <span className="text-[#E02D00]">Alongside You</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Every coach on our floor is nationally certified with at least five years of experience.
            Find the one who fits your goal — then book a free intro session.
          </p>
        </div>
      </section>

      {/* =========================== HIGHLIGHTS =========================== */}
      <section className="border-y border-white/10 bg-black py-10">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => (
              <div key={item.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={item.icon} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl font-black text-white lg:text-2xl">{item.value}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {item.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ======================== FILTERS + LISTING ======================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Filter bar */}
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            {/* Specialization chips */}
            <div className="flex flex-wrap gap-2.5">
              {specializations.map((spec) => {
                const isActive = spec === activeSpec;
                return (
                  <button
                    key={spec}
                    type="button"
                    onClick={() => setActiveSpec(spec)}
                    aria-pressed={isActive}
                    className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                      isActive
                        ? 'border-[#E02D00] bg-[#E02D00] text-white'
                        : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
                    }`}
                  >
                    {spec}
                  </button>
                );
              })}
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-72">
              <Icon
                name="search"
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search trainers…"
                aria-label="Search trainers"
                className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
              />
            </div>
          </div>

          {/* Result count */}
          <p className="mt-6 text-sm text-slate-500">
            Showing <span className="font-semibold text-white">{filtered.length}</span> of{' '}
            {trainers.length} trainers
            {activeSpec !== 'All' && (
              <>
                {' '}
                in <span className="text-[#E02D00]">{activeSpec}</span>
              </>
            )}
          </p>

          {/* Grid */}
          {filtered.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filtered.map((trainer) => (
                <TrainerCard key={trainer.id} trainer={trainer} />
              ))}
            </div>
          ) : (
            /* Empty state */
            <div className="mt-10 flex flex-col items-center rounded-3xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-sm">
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="search" className="h-8 w-8" />
              </div>
              <h3 className="mt-6 text-xl font-bold text-white">No trainers found</h3>
              <p className="mt-2 max-w-md text-slate-400">
                No coach matches that filter right now. Try a different specialization or clear your
                search.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#E02D00] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#ff4d21]"
              >
                <Icon name="refresh" className="h-4 w-4" />
                Reset Filters
              </button>
            </div>
          )}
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
            Not Sure Who To <span className="text-[#E02D00]">Train With?</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Book a free assessment and we’ll match you with the coach best suited to your goal,
            schedule and experience level.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E02D00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              Book Free Assessment
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/classes"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="calendarCheck" className="h-4 w-4" />
              Browse Classes
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Trainers;
