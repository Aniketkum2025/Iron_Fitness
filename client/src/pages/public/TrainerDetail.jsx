import { Link, useParams } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import TrainerCard from '../../components/cards/TrainerCard.jsx';
import { trainers } from '../../data/data.js';

/* ------------------------------------------------------------------
   Shown when the :id in the URL doesn't match any trainer
------------------------------------------------------------------ */
function TrainerNotFound() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.18),_transparent_60%)]" />

      <div className="relative z-10 mx-auto max-w-xl px-6 text-center lg:px-8">
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#E02D00]/15 text-[#E02D00]">
          <Icon name="userPlus" className="h-10 w-10" />
        </div>

        <h1 className="mt-8 text-3xl font-black uppercase text-white sm:text-4xl">
          Trainer <span className="text-[#E02D00]">Not Found</span>
        </h1>
        <p className="mt-4 leading-7 text-slate-400">
          This coach may have moved on or the link is out of date. Browse the full roster to find
          the right trainer for you.
        </p>

        <Link
          to="/trainers"
          className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-[#E02D00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
        >
          <Icon
            name="arrowLeft"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back To All Trainers
        </Link>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------
   TRAINER DETAIL PAGE
------------------------------------------------------------------ */
function TrainerDetail() {
  const { id } = useParams();
  const trainer = trainers.find((item) => String(item.id) === String(id));

  if (!trainer) return <TrainerNotFound />;

  const {
    name,
    role,
    specialization,
    experience,
    rating,
    sessions,
    img,
    bio,
    certifications,
    availability,
  } = trainer;

  const stats = [
    { icon: 'award', value: `${experience} yrs`, label: 'Experience' },
    { icon: 'trophy', value: sessions.toLocaleString('en-IN'), label: 'Sessions' },
    { icon: 'sparkles', value: rating.toFixed(1), label: 'Rating' },
    { icon: 'dumbbell', value: specialization, label: 'Specialization' },
  ];

  const otherTrainers = trainers.filter((item) => item.id !== trainer.id).slice(0, 4);

  return (
    <>
      {/* ========================= PROFILE HEADER ========================= */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src={img} className="h-full w-full object-cover" alt="" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/85 to-[#5c1806]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.22),_transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-16 pt-36 lg:px-8 lg:pb-20 lg:pt-44">
          {/* Breadcrumb */}
          <nav className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Link to="/home" className="transition hover:text-white">
              Home
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <Link to="/trainers" className="transition hover:text-white">
              Trainers
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <span className="text-[#E02D00]">{name}</span>
          </nav>

          <div className="mt-8 grid gap-10 lg:grid-cols-[420px_1fr] lg:gap-14">
            {/* Portrait */}
            <div className="relative">
              <img
                src={img}
                alt={name}
                className="h-[420px] w-full rounded-3xl object-cover shadow-2xl lg:h-[480px]"
              />

              <span className="absolute left-5 top-5 rounded-full border border-[#E02D00]/60 bg-black/70 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#E02D00] backdrop-blur-sm">
                {specialization}
              </span>

              {/* Rating badge */}
              <div className="absolute -bottom-5 left-5 right-5 flex items-center justify-between rounded-2xl border border-white/10 bg-black/85 px-5 py-4 backdrop-blur-md">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                    <Icon name="sparkles" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-lg font-black leading-none text-white">{rating.toFixed(1)}</p>
                    <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">
                      Member Rating
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-black leading-none text-white">
                    {sessions.toLocaleString('en-IN')}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-wider text-slate-400">
                    Sessions
                  </p>
                </div>
              </div>
            </div>

            {/* Details */}
            <div className="pt-6 lg:pt-2">
              <h1 className="text-4xl font-black uppercase leading-[1.05] sm:text-5xl">{name}</h1>
              <p className="mt-3 text-lg font-semibold text-[#E02D00]">{role}</p>

              <p className="mt-6 max-w-2xl leading-7 text-slate-300">{bio}</p>

              {/* Quick facts */}
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                    <Icon name="clock" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Availability
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">{availability}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 px-5 py-4 backdrop-blur-sm">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                    <Icon name="mapPin" className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                      Trains At
                    </p>
                    <p className="mt-0.5 text-sm font-semibold text-white">
                      Iron Fitness · Sector 62
                    </p>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <Link
                  to="/contact"
                  className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ff4d1a]"
                >
                  Book A Session
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
                <Link
                  to="/trainers"
                  className="group inline-flex items-center justify-center gap-3 rounded-md border border-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E53900]"
                >
                  <Icon
                    name="arrowLeft"
                    className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
                  />
                  All Trainers
                </Link>
              </div>

              {/* Socials */}
              <div className="mt-8 flex items-center gap-3">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Follow
                </span>
                {['instagram', 'facebook', 'youtube', 'whatsapp'].map((social) => (
                  <span
                    key={social}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                  >
                    <Icon name={social} className="h-4 w-4" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================= STATS ============================== */}
      <section className="border-y border-white/10 bg-black py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={stat.icon} className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xl font-black text-white lg:text-2xl">{stat.value}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-400">
                    {stat.label}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== CERTIFICATIONS + APPROACH =================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {/* Certifications */}
            <article className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="award" className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">Certifications</h2>
              <ul className="mt-5 space-y-3">
                {certifications.map((cert) => (
                  <li key={cert} className="flex items-start gap-3 text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {cert}
                  </li>
                ))}
              </ul>
            </article>

            {/* Coaching approach */}
            <article className="rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="target" className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">Coaching Approach</h2>
              <p className="mt-5 leading-7 text-slate-400">
                Every programme starts with a movement assessment, not a template. {name} builds
                progressions around your current capacity and reviews them every four weeks.
              </p>
            </article>

            {/* Book a slot */}
            <article className="relative overflow-hidden rounded-3xl border border-[#E02D00]/40 bg-white/5 p-8 backdrop-blur-sm">
              <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00]" />

              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="calendarCheck" className="h-6 w-6" />
              </div>
              <h2 className="mt-5 text-xl font-bold text-white">Book A Slot</h2>
              <p className="mt-4 leading-7 text-slate-400">
                Available {availability.toLowerCase()}. Personal training slots are limited to keep
                coaching quality high.
              </p>

              <Link
                to="/contact"
                className="mt-6 flex items-center justify-center gap-2 rounded-lg bg-[#E02D00] py-3 text-sm font-semibold text-white transition hover:bg-[#ff4d21]"
              >
                Enquire Now
                <Icon name="arrowRight" className="h-4 w-4" />
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ========================= OTHER TRAINERS ========================= */}
      <section className="bg-black pb-20 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
                More Coaches
              </span>
              <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
                Other <span className="text-[#E02D00]">Trainers</span>
              </h2>
            </div>

            <Link
              to="/trainers"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white transition hover:text-[#E02D00]"
            >
              View All
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {otherTrainers.map((item) => (
              <TrainerCard key={item.id} trainer={item} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default TrainerDetail;
