import { Link, Navigate, useParams } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';

/* ------------------------------------------------------------------
   PAGE CATALOG
   Mirrors MERN_Folder_Structure.md exactly — no invented pages.
   `done: true` marks a page whose design is already approved & built.
------------------------------------------------------------------ */
const SECTIONS = [
  {
    id: 'public',
    index: '01',
    icon: 'globe',
    title: 'Public Website',
    tagline: 'Marketing & Onboarding',
    intro:
      'The public face of Iron Fitness — Home, About, Trainers, Classes, Plans, Gallery and Contact, plus the Login / Register flow that turns a visitor into a member.',
    highlights: ['Home', 'About', 'Trainers', 'Classes', 'Plans', 'Gallery', 'Contact', 'Login / Register'],
    groups: [
      {
        folder: 'src/components/layout/',
        label: 'Shared Layout',
        pages: [
          { name: 'Navbar', path: '/navbar', icon: 'menu', desc: 'Sticky top navigation with active states — shown on every public page.', done: true },
          { name: 'Footer', path: '/footer', icon: 'layers', desc: 'Site footer — links, socials, join banner and member shortcuts.', done: true },
        ],
      },
      {
        folder: 'src/pages/public/',
        label: 'Public Pages',
        pages: [
          { name: 'Home', path: '/home', icon: 'home', desc: 'Landing page — hero, facilities, plans, about and contact sections.', done: true },
          { name: 'About', path: '/about', icon: 'info', desc: 'Our story, mission and the team behind Iron Fitness.', done: true },
          { name: 'Trainers', path: '/trainers', icon: 'users', desc: 'Trainer listing grid with specialization filters.', done: true },
          { name: 'TrainerDetail', path: '/trainers/1', icon: 'idCard', desc: 'A single trainer profile — bio, experience and schedule.', done: true },
          { name: 'Classes', path: '/classes', icon: 'dumbbell', desc: 'Classes and programs listing with timetable.', done: true },
          { name: 'Plans', path: '/plans', icon: 'crown', desc: 'Membership pricing tiers and feature comparison.', done: true },
          { name: 'Gallery', path: '/gallery', icon: 'image', desc: 'Gym image gallery with lightbox viewer.', done: true },
          { name: 'Contact', path: '/contact', icon: 'mail', desc: 'Enquiry form, map and direct contact details.', done: true },
          { name: 'NotFound', path: '/this-route-does-not-exist', icon: 'alert', desc: '404 screen shown for any unknown URL.', done: true },
        ],
      },
      {
        folder: 'src/pages/auth/',
        label: 'Authentication',
        pages: [
          { name: 'Login', path: '/login', icon: 'lock', desc: 'Email + password sign in with validation states.', done: true },
          { name: 'Register', path: '/register', icon: 'userPlus', desc: 'New member signup form.', done: true },
          { name: 'ForgotPassword', path: '/forgot-password', icon: 'key', desc: 'Request a password reset link by email.', done: true },
          { name: 'ResetPassword', path: '/reset-password', icon: 'refresh', desc: 'Set a new password using the emailed token.', done: true },
        ],
      },
    ],
  },
  {
    id: 'member',
    index: '02',
    icon: 'user',
    title: 'Member Dashboard',
    tagline: 'The Logged-in Member',
    intro:
      'Everything a member sees after login — profile, active subscription with days remaining, payment history, attendance log and their personal gym check-in QR code.',
    highlights: ['Profile', 'Subscription', 'Payments', 'Attendance', 'QR Check-in', 'Notifications'],
    groups: [
      {
        folder: 'src/pages/customer/',
        label: 'Member Pages',
        pages: [
          { name: 'DashboardHome', path: '/dashboard', icon: 'dashboard', desc: 'Overview — membership status, days left and quick stats.', done: true },
          { name: 'Profile', path: '/dashboard/profile', icon: 'user', desc: 'View and edit personal details, upload avatar.', done: true },
          { name: 'MySubscription', path: '/dashboard/subscription', icon: 'crown', desc: 'Current plan, validity and renewal history.', done: true },
          { name: 'MyPayments', path: '/dashboard/payments', icon: 'card', desc: 'Payment history with downloadable invoices.', done: true },
          { name: 'MyAttendance', path: '/dashboard/attendance', icon: 'calendarCheck', desc: 'Check-in history table and monthly streak.', done: true },
          { name: 'MyQrCode', path: '/dashboard/qr-code', icon: 'qr', desc: 'Personal check-in QR — scanned at the gym reception.', done: true },
          { name: 'Notifications', path: '/dashboard/notifications', icon: 'bell', desc: 'Alerts for renewals, reminders and announcements.', done: true },
          { name: 'ChangePassword', path: '/dashboard/change-password', icon: 'key', desc: 'Update account password securely.', done: true },
        ],
      },
    ],
  },
  {
    id: 'admin',
    index: '03',
    icon: 'shield',
    title: 'Admin Dashboard',
    tagline: 'Gym Operations Control',
    intro:
      'The operator console — manage members, trainers, plans and subscriptions, track payments and invoices, run the live QR attendance scanner and read revenue reports.',
    highlights: ['Members', 'Trainers', 'Plans', 'Payments', 'Attendance', 'Reports'],
    groups: [
      {
        folder: 'src/pages/admin/',
        label: 'Admin Pages',
        pages: [
          { name: 'AdminHome', path: '/admin', icon: 'dashboard', desc: 'Overview — total members, revenue and today’s check-ins.', done: true },
          { name: 'Members', path: '/admin/members', icon: 'users', desc: 'Member list with search, filter, CRUD and block.', done: true },
          { name: 'Trainers', path: '/admin/trainers', icon: 'idCard', desc: 'Trainer records — add, edit and remove.', done: true },
          { name: 'ManagePlans', path: '/admin/plans', icon: 'crown', desc: 'Create and edit membership plans and pricing.', done: true },
          { name: 'Subscriptions', path: '/admin/subscriptions', icon: 'list', desc: 'Assign, renew and cancel member subscriptions.', done: true },
          { name: 'Payments', path: '/admin/payments', icon: 'card', desc: 'All transactions with filters and refunds.', done: true },
          { name: 'Invoices', path: '/admin/invoices', icon: 'receipt', desc: 'Generated invoices, download and email.', done: true },
          { name: 'Attendance', path: '/admin/attendance', icon: 'calendarCheck', desc: 'Attendance records and daily reports.', done: true },
          { name: 'ScanPage', path: '/admin/scan', icon: 'scan', desc: 'Live QR scanner at reception for member check-in.', done: true },
          { name: 'Messages', path: '/admin/messages', icon: 'message', desc: 'Contact-form enquiry inbox with read / reply.', done: true },
          { name: 'Reports', path: '/admin/reports', icon: 'chart', desc: 'Revenue and member-growth charts.', done: true },
          { name: 'Settings', path: '/admin/settings', icon: 'settings', desc: 'Gym name, logo and contact configuration.', done: true },
        ],
      },
    ],
  },
];

const allPages = (section) => section.groups.flatMap((g) => g.pages);
const TOTAL_PAGES = SECTIONS.reduce((n, s) => n + allPages(s).length, 0);
const TOTAL_DONE = SECTIONS.reduce((n, s) => n + allPages(s).filter((p) => p.done).length, 0);

/* ------------------------------------------------------------------
   SHARED SHELL — background texture + top bar, matching the site style
------------------------------------------------------------------ */
function ShowcaseShell({ children }) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-black text-white">
      {/* Orange glow + grid texture (same treatment as the Home sections) */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.22),_transparent_55%)]" />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Top bar — same glass treatment as Navbar.jsx */}
      <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/70 px-6 backdrop-blur-2xl md:px-12">
        <div className="mx-auto flex max-w-screen-xl items-center justify-between gap-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img
              src="/images/logo/gym_logo.png"
              alt="Iron Fitness Logo"
              className="h-12 w-auto object-contain sm:h-16"
            />
            <span className="hidden border-l border-white/15 pl-3 text-[10px] font-semibold uppercase tracking-[0.28em] text-slate-400 sm:block">
              Design System
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-slate-300 md:inline-flex">
              <Icon name="layers" className="h-4 w-4 text-[#E02D00]" />
              {TOTAL_DONE} / {TOTAL_PAGES} screens
            </span>
            <Link
              to="/home"
              className="group inline-flex items-center gap-2 rounded-md border border-[#E53900] px-4 py-2 text-xs font-semibold text-white transition-all duration-300 hover:bg-[#E53900] sm:px-6 sm:text-sm"
            >
              Live Site
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </header>

      <main className="relative z-10">{children}</main>

      {/* Bottom rule — matches Footer.jsx gradient bar */}
      <div className="relative z-10 mt-8 border-t border-white/10">
        <div className="mx-auto flex max-w-screen-xl flex-col items-center justify-between gap-3 px-6 py-6 text-sm text-slate-500 md:flex-row lg:px-8">
          <p>Â© {new Date().getFullYear()} Iron Fitness — Design Showcase</p>
          <p className="text-xs uppercase tracking-[0.18em]">
            {TOTAL_PAGES} screens Â· 3 sections Â· one connected app
          </p>
        </div>
        <div className="h-[3px] w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00]" />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
   VIEW 1 — OVERVIEW (three clickable section boxes)
------------------------------------------------------------------ */
function Overview() {
  return (
    <ShowcaseShell>
      {/* Hero */}
      <section className="mx-auto max-w-screen-xl px-6 pb-14 pt-16 text-center lg:px-8 lg:pt-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#E02D00] bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
          <Icon name="layers" className="h-3.5 w-3.5" />
          Design Showcase
        </span>

        <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
          Every Screen Of <span className="text-[#E02D00]">Iron Fitness</span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
          Three connected experiences built on one design system — the public website, the member
          dashboard and the admin console. Pick a section to browse its screens.
        </p>

        {/* Progress */}
        <div className="mx-auto mt-10 max-w-md">
          <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
            <span>Design Progress</span>
            <span className="text-[#E02D00]">
              {TOTAL_DONE} / {TOTAL_PAGES}
            </span>
          </div>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00] transition-all duration-700"
              style={{ width: `${Math.max((TOTAL_DONE / TOTAL_PAGES) * 100, 2)}%` }}
            />
          </div>
        </div>
      </section>

      {/* Three section boxes */}
      <section className="mx-auto max-w-screen-xl px-6 pb-20 lg:px-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SECTIONS.map((section) => {
            const pages = allPages(section);
            return (
              <Link
                key={section.id}
                to={`/showcase/${section.id}`}
                className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_45px_rgba(224,45,0,.28)]"
              >
                {/* top gradient rule appears on hover */}
                <span className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-[#E02D00] via-orange-400 to-[#E02D00] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

                <div className="flex items-start justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                    <Icon name={section.icon} className="h-7 w-7" />
                  </div>
                  <span className="text-4xl font-black leading-none text-white/10 transition-colors duration-500 group-hover:text-[#E02D00]/30">
                    {section.index}
                  </span>
                </div>

                <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E02D00]">
                  {section.tagline}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-white">{section.title}</h2>

                <p className="mt-3 text-sm leading-6 text-slate-400">{section.intro}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {section.highlights.map((h) => (
                    <span
                      key={h}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-300"
                    >
                      {h}
                    </span>
                  ))}
                </div>

                <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                  <span className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
                    {pages.length} Screens
                  </span>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-white transition-colors duration-300 group-hover:text-[#E02D00]">
                    Browse
                    <Icon
                      name="arrowRight"
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </ShowcaseShell>
  );
}

/* ------------------------------------------------------------------
   VIEW 2 — SECTION LISTING (sub-menu of that section's pages)
------------------------------------------------------------------ */
function SectionListing({ section }) {
  const pages = allPages(section);
  const done = pages.filter((p) => p.done).length;

  return (
    <ShowcaseShell>
      {/* Section header */}
      <section className="mx-auto max-w-screen-xl px-6 pb-10 pt-12 lg:px-8">
        <Link
          to="/"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-400 transition hover:text-white"
        >
          <Icon
            name="arrowLeft"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          All Sections
        </Link>

        <div className="mt-6 flex flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between lg:p-9">
          <div className="flex items-start gap-5">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name={section.icon} className="h-7 w-7" />
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#E02D00]">
                {section.tagline}
              </p>
              <h1 className="mt-1.5 text-3xl font-black uppercase text-white lg:text-4xl">
                {section.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-400">{section.intro}</p>
            </div>
          </div>

          <div className="shrink-0 rounded-2xl border border-white/10 bg-black/40 px-6 py-4 text-center">
            <p className="text-3xl font-black text-white">
              {done}
              <span className="text-lg text-slate-500">/{pages.length}</span>
            </p>
            <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-500">
              Designed
            </p>
          </div>
        </div>
      </section>

      {/* Page groups */}
      {section.groups.map((group) => (
        <section key={group.folder} className="mx-auto max-w-screen-xl px-6 pb-12 lg:px-8">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
              {group.label}
            </h2>
            <span className="h-px flex-1 bg-white/10" />
            <code className="rounded-md border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-slate-400">
              {group.folder}
            </code>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {group.pages.map((page) => (
              <Link
                key={page.name}
                to={page.path}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E02D00]/60 hover:shadow-[0_0_35px_rgba(224,45,0,.22)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                    <Icon name={page.icon} className="h-5 w-5" />
                  </div>

                  {page.done ? (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E02D00]/50 bg-[#E02D00]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00]">
                      <Icon name="check" className="h-3 w-3" />
                      Ready
                    </span>
                  ) : (
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      In Design
                    </span>
                  )}
                </div>

                <h3 className="mt-5 text-lg font-bold text-white transition-colors duration-300 group-hover:text-[#E02D00]">
                  {page.name}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-400">{page.desc}</p>

                <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                  <code className="text-[11px] text-slate-500">{page.path}</code>
                  <Icon
                    name="arrowRight"
                    className="h-4 w-4 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E02D00]"
                  />
                </div>
              </Link>
            ))}
          </div>
        </section>
      ))}

      {/* Jump to the other sections — keeps everything one connected app */}
      <section className="mx-auto max-w-screen-xl px-6 pb-16 lg:px-8">
        <div className="mb-5 flex items-center gap-4">
          <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
            Other Sections
          </h2>
          <span className="h-px flex-1 bg-white/10" />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          {SECTIONS.filter((s) => s.id !== section.id).map((s) => (
            <Link
              key={s.id}
              to={`/showcase/${s.id}`}
              className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                <Icon name={s.icon} className="h-5 w-5" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-white">{s.title}</h3>
                <p className="truncate text-xs text-slate-400">{allPages(s).length} screens</p>
              </div>
              <Icon
                name="arrowRight"
                className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#E02D00]"
              />
            </Link>
          ))}
        </div>
      </section>
    </ShowcaseShell>
  );
}

/* ------------------------------------------------------------------
   ENTRY POINT
   `/`                  â†’ three section boxes
   `/showcase/:section` â†’ that section's page listing
------------------------------------------------------------------ */
function DesignShowcase() {
  const { section: sectionId } = useParams();

  if (!sectionId) return <Overview />;

  const section = SECTIONS.find((s) => s.id === sectionId);
  if (!section) return <Navigate to="/" replace />;

  return <SectionListing section={section} />;
}

export default DesignShowcase;
