import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';
import TrainerCard from '../cards/TrainerCard.jsx';
import { trainers } from '../../data/data.js';

// Compact "Trainers" section on Home — a glimpse of the full roster.
function TrainersPreview() {
  const featured = trainers.slice(0, 4);

  return (
    <section id="trainers" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(224,45,0,0.12),_transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Our Trainers
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Coaches Who Train <span className="text-[#E02D00]">Alongside You</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Nationally certified, minimum five years on the floor — and they still train here too.
          </p>
        </div>

        {/* Roster */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((trainer) => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>

        {/* Footer CTA */}
        <div className="mt-12 text-center">
          <Link
            to="/trainers"
            className="group inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
          >
            View All Trainers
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

export default TrainersPreview;
