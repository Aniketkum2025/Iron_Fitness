import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

/**
 * A single trainer card — used on the Trainers listing page and in the
 * TrainersPreview section on Home.
 */
function TrainerCard({ trainer }) {
  const { id, name, role, specialization, experience, rating, img } = trainer;

  return (
    <article className="group relative h-[420px] overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.28)]">
      <img
        src={img}
        alt={name}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent" />

      {/* Specialization badge */}
      <span className="absolute left-5 top-5 rounded-full border border-[#E02D00]/60 bg-black/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00] backdrop-blur-sm">
        {specialization}
      </span>

      {/* Rating */}
      <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
        <Icon name="sparkles" className="h-3 w-3 text-[#E02D00]" />
        {rating.toFixed(1)}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-6">
        <h3 className="text-xl font-bold text-white">{name}</h3>
        <p className="mt-1 text-sm text-[#E02D00]">{role}</p>

        <div className="mt-4 flex items-center gap-4 border-t border-white/10 pt-4 text-xs text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <Icon name="award" className="h-3.5 w-3.5 text-[#E02D00]" />
            {experience} yrs exp
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Icon name="dumbbell" className="h-3.5 w-3.5 text-[#E02D00]" />
            {specialization}
          </span>
        </div>

        <Link
          to={`/trainers/${id}`}
          className="mt-5 flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
        >
          View Profile
          <Icon
            name="arrowRight"
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </Link>
      </div>
    </article>
  );
}

export default TrainerCard;
