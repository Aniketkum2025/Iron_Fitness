import { Link } from 'react-router-dom';

import Footer from '../../components/layout/Footer.jsx';
import Icon from '../../components/common/Icon.jsx';

const NOTES = [
  { icon: 'layers', title: 'Four columns', text: 'Brand + socials, Explore, Membership and Get In Touch — reflowing to two then one column on smaller screens.' },
  { icon: 'user', title: 'Member shortcuts', text: 'Quick links into the dashboard, QR code and password reset for logged-in members.' },
  { icon: 'target', title: 'Data-driven', text: 'Every link set lives in src/data/navigation.js, so the footer and navbar never drift apart.' },
];

// Live preview of the shared Footer, shown from the Design Showcase.
function FooterPreview() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* Explanation panel */}
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.18),_transparent_55%)]" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-16 pb-12 lg:px-8">
          <Link
            to="/showcase/public"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            <Icon name="arrowLeft" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Public Website
          </Link>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            <Icon name="layers" className="h-3.5 w-3.5" />
            Shared Layout
          </span>

          <h1 className="mt-5 text-4xl font-black uppercase leading-[1.05] sm:text-5xl">
            The <span className="text-[#E02D00]">Footer</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            This is the live site footer, mounted on its own. It closes every public page via{' '}
            <code className="text-slate-300">PublicLayout</code>. The real component is rendered at
            the bottom of this screen.
          </p>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {NOTES.map((note) => (
              <div key={note.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={note.icon} className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-bold text-white">{note.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">{note.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              to="/navbar"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#E02D00] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              View The Navbar
              <Icon name="arrowRight" className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              to="/home"
              className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="globe" className="h-4 w-4" />
              See It On A Live Page
            </Link>
          </div>

          <p className="mt-12 text-center text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
            ↓ Live footer below ↓
          </p>
        </div>
      </div>

      {/* The real component, mounted live */}
      <Footer />
    </div>
  );
}

export default FooterPreview;
