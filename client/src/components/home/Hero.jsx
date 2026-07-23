import { Link } from 'react-router-dom';

import Icon from '../common/Icon.jsx';

const QUICK_FACTS = [
  { icon: 'users', label: '4,500+ members' },
  { icon: 'clock', label: 'Open 24×7' },
  { icon: 'award', label: '12 years in Noida' },
];

// Landing hero — first screen on Home.
function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden text-white">
      {/* Desktop background */}
      <div className="absolute inset-0 hidden lg:block">
        <img src="/images/hero/back_banner.png" className="h-full w-full object-cover" alt="" />
      </div>

      {/* Mobile background */}
      <div className="absolute inset-0 lg:hidden">
        <img
          src="/images/hero/hero_mobile_bannner1.png"
          className="h-full w-full object-cover object-top"
          alt=""
        />
      </div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-black/60 lg:bg-black/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,45,0,0.20),_transparent_45%)]" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 pt-32 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <p className="inline-flex rounded-full border border-[#E02D00] bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#E02D00] backdrop-blur-sm">
            <span className="text-white">One Membership,</span>&nbsp;Unlimited Access
          </p>

          <h1 className="mt-6 text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            Premium Gyms &amp; Fitness Centres In <span className="text-[#E02D00]">Noida</span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
            Work out your way at fitness studios or at home with <strong>IRON FITNESS</strong>,
            supported by expert trainers, nutrition guidance and premium fitness facilities.
          </p>

          {/* Actions */}
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Link
              to="/register"
              className="group inline-flex items-center justify-center gap-3 rounded-md bg-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d1a]"
            >
              Join Now
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

            <Link
              to="/plans"
              className="inline-flex items-center justify-center gap-3 rounded-md border border-[#E53900] px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#E53900]"
            >
              <Icon name="crown" className="h-4 w-4" />
              View Plans
            </Link>
          </div>

          {/* Quick facts */}
          <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
            {QUICK_FACTS.map((fact) => (
              <span
                key={fact.label}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300"
              >
                <Icon name={fact.icon} className="h-4 w-4 text-[#E02D00]" />
                {fact.label}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#features"
        aria-label="Scroll to content"
        className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-slate-400 transition hover:text-[#E02D00] lg:flex"
      >
        <span className="text-[10px] font-semibold uppercase tracking-[0.2em]">Scroll</span>
        <span className="flex h-9 w-9 animate-bounce items-center justify-center rounded-full border border-white/20">
          <Icon name="chevronDown" className="h-4 w-4" />
        </span>
      </a>
    </section>
  );
}

export default Hero;
