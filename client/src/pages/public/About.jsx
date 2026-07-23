import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';

/* ------------------------------------------------------------------
   PAGE CONTENT
------------------------------------------------------------------ */
const PILLARS = [
  {
    icon: 'target',
    title: 'Our Mission',
    text: 'Make premium fitness accessible to every person in Noida — with honest pricing, certified coaching and equipment that actually performs.',
  },
  {
    icon: 'eye',
    title: 'Our Vision',
    text: 'To become the region’s most trusted fitness community, where progress is measured in confidence and consistency — not just kilograms.',
  },
  {
    icon: 'heart',
    title: 'Our Values',
    text: 'Discipline over shortcuts. Respect for every body type and every starting point. A clean, safe floor that members are proud to train on.',
  },
];

const STATS = [
  { value: 4500, suffix: '+', label: 'Active Members' },
  { value: 25, suffix: '+', label: 'Expert Trainers' },
  { value: 12, suffix: '', label: 'Years of Service' },
  { value: 40, suffix: '+', label: 'Weekly Classes' },
];

const REASONS = [
  { icon: 'dumbbell', title: 'Modern Equipment', text: 'Latest strength and cardio machines, serviced every month.' },
  { icon: 'idCard', title: 'Certified Trainers', text: 'Every coach is nationally certified with 5+ years on the floor.' },
  { icon: 'clock', title: 'Open 24×7', text: 'Train on your schedule — early mornings or late nights.' },
  { icon: 'heartPulse', title: 'Nutrition Support', text: 'Personalised diet plans built around your goals and budget.' },
  { icon: 'scan', title: 'QR Check-in', text: 'Scan once at reception — no registers, no queues.' },
  { icon: 'shield', title: 'Safe & Hygienic', text: 'Sanitised floors, spotters on duty and a full first-aid station.' },
];

const TEAM = [
  {
    name: 'Rohit Sharma',
    role: 'Founder & Head Coach',
    img: 'https://images.unsplash.com/photo-1567013127542-490d757e51fc?w=600',
  },
  {
    name: 'Ananya Verma',
    role: 'Strength & Conditioning',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=600',
  },
  {
    name: 'Kabir Malhotra',
    role: 'Personal Training Lead',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600',
  },
  {
    name: 'Simran Kaur',
    role: 'Yoga & Mobility',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600',
  },
];

const MILESTONES = [
  { year: '2013', title: 'The First Floor', text: 'Iron Fitness opens in Sector 62 with 12 machines and 40 members.' },
  { year: '2017', title: 'Studio Expansion', text: 'Dedicated yoga and functional-training studios added.' },
  { year: '2021', title: 'Going Digital', text: 'QR check-in and online membership management rolled out.' },
  { year: '2025', title: '4,500 Strong', text: 'Now one of Noida’s largest member communities across 3 floors.' },
];

/* ------------------------------------------------------------------
   Count-up animation — starts when the stats strip scrolls into view
------------------------------------------------------------------ */
function useCountUp(target, active, duration = 1600) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return undefined;

    let frame;
    let start;

    const tick = (now) => {
      if (start === undefined) start = now;
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      setValue(Math.round(target * (1 - Math.pow(1 - progress, 3))));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [target, active, duration]);

  return value;
}

function StatItem({ stat, active }) {
  const value = useCountUp(stat.value, active);

  return (
    <div className="text-center">
      <p className="text-4xl font-black text-white lg:text-5xl">
        {value.toLocaleString('en-IN')}
        <span className="text-[#E02D00]">{stat.suffix}</span>
      </p>
      <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
        {stat.label}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------
   ABOUT PAGE
------------------------------------------------------------------ */
function About() {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);

  useEffect(() => {
    const node = statsRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setStatsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src="/images/hero/back_banner.png"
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

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-28 lg:pt-44">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Link to="/home" className="transition hover:text-white">
              Home
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <span className="text-[#E02D00]">About</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            About Us
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            The Most Trusted <span className="text-[#E02D00]">Gym In Noida</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Since 2013 we’ve helped thousands of people build strength, confidence and a habit that
            sticks. Not a chain. Not a franchise. Just a serious gym run by people who train here
            too.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/plans"
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#ff4d1a]"
            >
              View Membership Plans
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E53900]"
            >
              <Icon name="phone" className="h-4 w-4" />
              Talk To Us
            </Link>
          </div>
        </div>
      </section>

      {/* ============================ OUR STORY ============================ */}
      <section className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(224,45,0,0.12),_transparent_45%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Image collage */}
            <div className="relative">
              <img
                src="/images/gallery/strength.jpg"
                alt="Iron Fitness strength floor"
                className="w-full rounded-3xl object-cover shadow-2xl"
              />

              <img
                src="/images/gallery/personal-training.jpg"
                alt="Personal training session"
                className="absolute -bottom-10 -right-4 hidden w-48 rounded-2xl border-4 border-black object-cover shadow-2xl lg:block xl:w-56"
              />

              {/* Floating badge */}
              <div className="absolute -left-4 top-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/80 px-5 py-4 backdrop-blur-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                  <Icon name="trophy" className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-black text-white">12 Years</p>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Of Serving Noida
                  </p>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div className="lg:pl-4">
              <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
                Our Story
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                Built By Lifters, <span className="text-[#E02D00]">For Lifters</span>
              </h2>

              <p className="mt-5 leading-7 text-slate-400">
                Iron Fitness started in 2013 as a single 1,800 sq ft floor in Sector 62 with twelve
                machines and forty members. There was no marketing budget — just a promise that
                anyone who walked in would be coached properly and never sold something they didn’t
                need.
              </p>

              <p className="mt-4 leading-7 text-slate-400">
                Twelve years later that floor has grown to three, the equipment is replaced on a
                fixed cycle, and the coaching team has expanded to twenty-five certified
                professionals. The promise hasn’t changed.
              </p>

              <ul className="mt-8 space-y-4">
                {[
                  'Transparent pricing — no lock-in contracts or hidden joining fees.',
                  'Every member gets a free assessment and a starting programme.',
                  'Equipment serviced monthly, floors sanitised twice daily.',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-3 text-slate-300">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                      <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== MISSION / VISION / VALUES ==================== */}
      <section className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/cardio.jpg"
            className="h-full w-full object-cover opacity-25"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#5c1806]/60" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              What Drives Us
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Mission, Vision & <span className="text-[#E02D00]">Values</span>
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {PILLARS.map((pillar) => (
              <article
                key={pillar.title}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.25)]"
              >
                <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                  <Icon name={pillar.icon} className="h-7 w-7" />
                </div>

                <h3 className="mt-6 text-xl font-bold text-white">{pillar.title}</h3>
                <p className="mt-3 leading-7 text-slate-400">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================= STATS ============================== */}
      <section ref={statsRef} className="border-y border-white/10 bg-black py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
            {STATS.map((stat) => (
              <StatItem key={stat.label} stat={stat} active={statsVisible} />
            ))}
          </div>
        </div>
      </section>

      {/* =========================== WHY CHOOSE US ========================= */}
      <section className="bg-black py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Why Iron Fitness
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Everything You Need To <span className="text-[#E02D00]">Stay Fit</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-slate-400">
              Six reasons members stay with us for years — not months.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {REASONS.map((reason) => (
              <article
                key={reason.title}
                className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E02D00]/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                  <Icon name={reason.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{reason.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-slate-400">{reason.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ JOURNEY ============================= */}
      <section className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Our Journey
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Twelve Years, <span className="text-[#E02D00]">One Floor At A Time</span>
            </h2>
          </div>

          <div className="relative">
            {/* Connecting line (desktop) */}
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-transparent via-[#E02D00]/50 to-transparent lg:block" />

            <div className="grid gap-8 lg:grid-cols-4">
              {MILESTONES.map((milestone) => (
                <div key={milestone.year} className="relative">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E02D00]/60 bg-black text-sm font-black text-[#E02D00]">
                    <Icon name="flame" className="h-5 w-5" />
                  </div>
                  <p className="mt-5 text-2xl font-black text-white">{milestone.year}</p>
                  <h3 className="mt-1 font-semibold text-[#E02D00]">{milestone.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{milestone.text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============================== TEAM ============================== */}
      <section className="bg-black py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-14 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Our Team
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              The People Behind <span className="text-[#E02D00]">Your Progress</span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TEAM.map((member) => (
              <article
                key={member.name}
                className="group relative h-[400px] overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.28)]"
              >
                <img
                  src={member.img}
                  alt={member.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <h3 className="text-lg font-bold text-white">{member.name}</h3>
                  <p className="mt-1 text-sm text-[#E02D00]">{member.role}</p>

                  <div className="mt-4 flex items-center gap-2 opacity-0 transition-all duration-500 group-hover:opacity-100">
                    {['instagram', 'facebook', 'whatsapp'].map((social) => (
                      <span
                        key={social}
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 text-slate-300 transition hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                      >
                        <Icon name={social} className="h-4 w-4" />
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/trainers"
              className="group inline-flex items-center gap-3 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              Meet All Trainers
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* =============================== CTA ============================== */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/yoga.jpg"
            className="h-full w-full object-cover opacity-30"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.25),_transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Your First Session Is <span className="text-[#E02D00]">On Us</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Walk in for a free assessment and a trial workout with one of our coaches. No card
            required, no pressure to join.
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
              <Icon name="mapPin" className="h-4 w-4" />
              Visit The Gym
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
