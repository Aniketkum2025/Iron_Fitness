import { Link } from 'react-router-dom';

import Navbar from '../../components/layout/Navbar.jsx';
import Icon from '../../components/common/Icon.jsx';

const NOTES = [
  { icon: 'menu', title: 'Sticky & responsive', text: 'Fixed to the top, compacts on scroll, and collapses into a slide-down menu below the xl breakpoint.' },
  { icon: 'target', title: 'Active states', text: 'Uses NavLink so the current page is highlighted with an orange underline in both desktop and mobile menus.' },
  { icon: 'layers', title: 'Data-driven', text: 'Links come from navLinks in src/data/navigation.js — add a page there and it appears everywhere.' },
];

// Live preview of the shared Navbar, shown from the Design Showcase.
function NavbarPreview() {
  return (
    <div className="relative min-h-screen bg-black text-white">
      {/* The real component, mounted live */}
      <Navbar />

      {/* Explanation panel (pushed below the fixed navbar) */}
      <div className="relative overflow-hidden pt-32">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.18),_transparent_55%)]" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 pb-20 lg:px-8">
          <Link
            to="/showcase/public"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
          >
            <Icon name="arrowLeft" className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" />
            Back to Public Website
          </Link>

          <span className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            <Icon name="menu" className="h-3.5 w-3.5" />
            Shared Layout
          </span>

          <h1 className="mt-5 text-4xl font-black uppercase leading-[1.05] sm:text-5xl">
            The <span className="text-[#E02D00]">Navbar</span>
          </h1>
          <p className="mt-4 max-w-2xl text-slate-400">
            This is the live top navigation, mounted on its own. Scroll the page to watch it compact,
            or shrink the window below <code className="text-slate-300">xl</code> to see the mobile
            menu. It sits on top of every public page via <code className="text-slate-300">PublicLayout</code>.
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
              to="/footer"
              className="group inline-flex items-center gap-2 rounded-lg bg-[#E02D00] px-6 py-3 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              View The Footer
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

          {/* Filler so there's something to scroll against */}
          <div className="mt-12 space-y-4">
            {Array.from({ length: 3 }, (_, index) => (
              <div
                key={`filler-${index + 1}`}
                className="h-24 rounded-2xl border border-white/5 bg-white/[0.02]"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default NavbarPreview;
