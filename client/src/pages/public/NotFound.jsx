import { Link, useLocation } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';

const QUICK_LINKS = [
  { to: '/home', icon: 'home', label: 'Home', desc: 'Back to the start' },
  { to: '/plans', icon: 'crown', label: 'Plans', desc: 'Membership pricing' },
  { to: '/trainers', icon: 'users', label: 'Trainers', desc: 'Meet the coaches' },
  { to: '/contact', icon: 'mail', label: 'Contact', desc: 'Talk to the team' },
];

/* ------------------------------------------------------------------
   404 PAGE
   Rendered by the catch-all route, so it stands alone (no PublicLayout)
   and brings its own way back into the site.
------------------------------------------------------------------ */
function NotFound() {
  const { pathname } = useLocation();

  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-black py-24 text-white">
      {/* Background treatment — same language as the rest of the site */}
      <div className="absolute inset-0">
        <img
          src="/images/gallery/strength.jpg"
          className="h-full w-full object-cover opacity-25"
          alt=""
        />
      </div>
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.22),_transparent_60%)]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-4xl px-6 text-center lg:px-8">
        {/* Broken-barbell mark */}
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-[#E02D00]/40 bg-[#E02D00]/10 text-[#E02D00]">
          <svg
            viewBox="0 0 64 40"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            className="h-12 w-12"
            aria-hidden="true"
          >
            {/* left plate + bar */}
            <path d="M8 12v16M14 8v24M20 20h8" />
            {/* snapped middle */}
            <path d="M28 20l4-5M36 20l-4 5" />
            {/* right bar + plate */}
            <path d="M36 20h8M50 8v24M56 12v16" />
          </svg>
        </div>

        <p className="mt-8 text-7xl font-black leading-none tracking-tight text-white sm:text-8xl lg:text-9xl">
          4<span className="text-[#E02D00]">0</span>4
        </p>

        <h1 className="mt-6 text-2xl font-black uppercase sm:text-3xl lg:text-4xl">
          This Rep Doesn&apos;t <span className="text-[#E02D00]">Exist</span>
        </h1>

        <p className="mx-auto mt-4 max-w-lg leading-7 text-slate-400">
          The page you were looking for has been moved, renamed, or never made it to the floor.
        </p>

        {/* The URL that failed */}
        <p className="mx-auto mt-6 inline-flex max-w-full items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">
          <Icon name="alert" className="h-3.5 w-3.5 shrink-0 text-[#E02D00]" />
          <code className="truncate text-xs text-slate-400">{pathname}</code>
        </p>

        {/* Actions */}
        <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
          <Button to="/home" size="lg" icon="arrowLeft" iconPosition="left">
            Back To Home
          </Button>
          <Button to="/" size="lg" variant="ghost" icon="layers" iconPosition="left">
            Design Showcase
          </Button>
        </div>

        {/* Quick links */}
        <div className="mt-14">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            Or jump straight to
          </p>

          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {QUICK_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-left backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                  <Icon name={link.icon} className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="font-semibold text-white">{link.label}</p>
                  <p className="truncate text-xs text-slate-500">{link.desc}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default NotFound;
