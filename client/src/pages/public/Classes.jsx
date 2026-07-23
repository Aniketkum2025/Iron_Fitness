import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import { classCategories, classes, days, trainers } from '../../data/data.js';

const INTENSITY_STYLES = {
  Low: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Medium: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  High: 'border-[#E02D00]/50 bg-[#E02D00]/10 text-[#E02D00]',
};

const trainerName = (trainerId) =>
  trainers.find((trainer) => trainer.id === trainerId)?.name ?? 'Iron Fitness Coach';

/* ------------------------------------------------------------------
   One class card in the listing grid
------------------------------------------------------------------ */
function ClassCard({ item }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.25)]">
      {/* Cover */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={item.img}
          alt={item.name}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full border border-[#E02D00]/60 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00] backdrop-blur-sm">
          {item.category}
        </span>

        <span
          className={`absolute right-4 top-4 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm ${
            INTENSITY_STYLES[item.intensity]
          }`}
        >
          {item.intensity} Intensity
        </span>

        <div className="absolute inset-x-0 bottom-0 p-5">
          <h3 className="text-xl font-bold text-white">{item.name}</h3>
          <p className="mt-1 text-xs text-slate-300">with {trainerName(item.trainerId)}</p>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm leading-6 text-slate-400">{item.desc}</p>

        {/* Meta */}
        <div className="mt-5 grid grid-cols-3 gap-3 border-y border-white/10 py-4 text-center">
          <div>
            <p className="text-sm font-bold text-white">{item.duration} min</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Duration</p>
          </div>
          <div className="border-x border-white/10">
            <p className="text-sm font-bold text-white">{item.capacity}</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Spots</p>
          </div>
          <div>
            <p className="text-sm font-bold text-white">{item.level}</p>
            <p className="mt-0.5 text-[10px] uppercase tracking-wider text-slate-500">Level</p>
          </div>
        </div>

        {/* Slots */}
        <div className="mt-5 flex flex-wrap gap-2">
          {item.slots.map((slot) => (
            <span
              key={`${slot.day}-${slot.time}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] text-slate-300"
            >
              <Icon name="clock" className="h-3 w-3 text-[#E02D00]" />
              {slot.day} · {slot.time}
            </span>
          ))}
        </div>

        <Link
          to="/contact"
          className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-white/25 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
        >
          Book This Class
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

/* ------------------------------------------------------------------
   CLASSES PAGE
------------------------------------------------------------------ */
function Classes() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeDay, setActiveDay] = useState('Mon');

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? classes
        : classes.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  // Sessions for the selected day, ordered by clock time
  const daySessions = useMemo(() => {
    const toMinutes = (time) => {
      const [clock, meridiem] = time.split(' ');
      const [rawHour, minute] = clock.split(':').map(Number);
      const hour = (rawHour % 12) + (meridiem === 'PM' ? 12 : 0);
      return hour * 60 + minute;
    };

    return classes
      .flatMap((item) =>
        item.slots
          .filter((slot) => slot.day === activeDay)
          .map((slot) => ({ ...item, time: slot.time, sortKey: toMinutes(slot.time) }))
      )
      .sort((a, b) => a.sortKey - b.sortKey);
  }, [activeDay]);

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src="/images/gallery/cardio.jpg" className="h-full w-full object-cover" alt="" />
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
            <span className="text-[#E02D00]">Classes</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Classes & Programs
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            Train With A <span className="text-[#E02D00]">Group That Pushes</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Forty coached sessions a week across strength, conditioning, yoga and boxing. Every
            class is capped so you actually get coaching — not a crowd.
          </p>
        </div>
      </section>

      {/* ========================= CLASS LISTING ========================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Our Programs
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Pick Your <span className="text-[#E02D00]">Discipline</span>
            </h2>
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {classCategories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'border-[#E02D00] bg-[#E02D00] text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Showing <span className="font-semibold text-white">{filtered.length}</span> of{' '}
            {classes.length} classes
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <ClassCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================== TIMETABLE =========================== */}
      <section className="relative overflow-hidden bg-black py-16 lg:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(224,45,0,0.14),_transparent_50%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Weekly Timetable
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              This Week At <span className="text-[#E02D00]">Iron Fitness</span>
            </h2>
          </div>

          {/* Day tabs */}
          <div className="flex flex-wrap justify-center gap-2">
            {days.map((day) => {
              const isActive = day === activeDay;
              const count = classes.reduce(
                (total, item) => total + item.slots.filter((slot) => slot.day === day).length,
                0
              );

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => setActiveDay(day)}
                  aria-pressed={isActive}
                  className={`flex min-w-[72px] flex-col items-center rounded-xl border px-4 py-3 transition-all duration-300 ${
                    isActive
                      ? 'border-[#E02D00] bg-[#E02D00] text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
                  }`}
                >
                  <span className="text-sm font-bold">{day}</span>
                  <span
                    className={`mt-0.5 text-[10px] uppercase tracking-wider ${
                      isActive ? 'text-white/80' : 'text-slate-500'
                    }`}
                  >
                    {count} {count === 1 ? 'class' : 'classes'}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Sessions for the selected day */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
            {daySessions.length > 0 ? (
              <ul className="divide-y divide-white/10">
                {daySessions.map((session) => (
                  <li
                    key={`${session.id}-${session.time}`}
                    className="group flex flex-col gap-4 p-5 transition hover:bg-white/5 sm:flex-row sm:items-center sm:gap-6 sm:p-6"
                  >
                    {/* Time */}
                    <div className="flex items-center gap-3 sm:w-36 sm:shrink-0">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                        <Icon name="clock" className="h-5 w-5" />
                      </div>
                      <span className="font-bold text-white">{session.time}</span>
                    </div>

                    {/* Class */}
                    <div className="min-w-0 flex-1">
                      <h3 className="font-bold text-white transition-colors group-hover:text-[#E02D00]">
                        {session.name}
                      </h3>
                      <p className="mt-1 text-sm text-slate-400">
                        {trainerName(session.trainerId)} · {session.duration} min ·{' '}
                        {session.capacity} spots
                      </p>
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap items-center gap-2 sm:shrink-0">
                      <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-[11px] text-slate-300">
                        {session.level}
                      </span>
                      <span
                        className={`rounded-full border px-3 py-1 text-[11px] font-semibold ${
                          INTENSITY_STYLES[session.intensity]
                        }`}
                      >
                        {session.intensity}
                      </span>
                    </div>

                    <Link
                      to="/contact"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] sm:shrink-0"
                    >
                      Book
                      <Icon name="arrowRight" className="h-4 w-4" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="flex flex-col items-center px-6 py-16 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name="calendarCheck" className="h-8 w-8" />
                </div>
                <h3 className="mt-6 text-xl font-bold text-white">No classes on {activeDay}</h3>
                <p className="mt-2 max-w-md text-slate-400">
                  The floor is still open for open-gym training. Pick another day to see coached
                  sessions.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* =============================== CTA ============================== */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/personal-training.jpg"
            className="h-full w-full object-cover opacity-30"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.25),_transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            All Classes Included In <span className="text-[#E02D00]">Pro & Elite</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Unlimited group classes come standard with every Pro and Elite membership — no
            per-session charges, no booking fees.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/plans"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E02D00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              See Membership Plans
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/trainers"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="users" className="h-4 w-4" />
              Meet The Coaches
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Classes;
