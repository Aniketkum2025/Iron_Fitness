import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';
import { classes, trainers } from '../../data/data.js';

const INTENSITY_STYLES = {
  Low: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Medium: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  High: 'border-[#E02D00]/50 bg-[#E02D00]/10 text-[#E02D00]',
};

const trainerName = (trainerId) =>
  trainers.find((trainer) => trainer.id === trainerId)?.name ?? 'Iron Fitness Coach';

// Compact "Classes" section on Home — a slice of the weekly programme.
function ProgramsGrid() {
  const featured = classes.slice(0, 4);

  return (
    <section id="classes" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="absolute inset-0">
        <img
          src="/images/gallery/cardio.jpg"
          className="h-full w-full object-cover opacity-20"
          alt=""
        />
      </div>
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#5c1806]/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Classes &amp; Programs
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Train With A <span className="text-[#E02D00]">Group That Pushes</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Forty coached sessions a week — every class capped so you actually get coaching.
          </p>
        </div>

        {/* Programme cards */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((item) => (
            <article
              key={item.id}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_35px_rgba(224,45,0,.25)]"
            >
              <div className="relative h-36 overflow-hidden">
                <img
                  src={item.img}
                  alt={item.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

                <span
                  className={`absolute right-3 top-3 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider backdrop-blur-sm ${
                    INTENSITY_STYLES[item.intensity]
                  }`}
                >
                  {item.intensity}
                </span>

                <span className="absolute bottom-3 left-4 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00]">
                  {item.category}
                </span>
              </div>

              <div className="p-5">
                <h3 className="font-bold text-white transition-colors duration-300 group-hover:text-[#E02D00]">
                  {item.name}
                </h3>
                <p className="mt-1 text-xs text-slate-400">with {trainerName(item.trainerId)}</p>

                <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-3 text-xs text-slate-400">
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="clock" className="h-3.5 w-3.5 text-[#E02D00]" />
                    {item.duration} min
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Icon name="users" className="h-3.5 w-3.5 text-[#E02D00]" />
                    {item.capacity} spots
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/classes"
            className="group inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
          >
            See Full Timetable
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

export default ProgramsGrid;
