import { Link } from 'react-router-dom';

import Hero from '../../components/home/Hero';
import StatsCounter from '../../components/home/StatsCounter';
import Features from '../../components/home/Features';
import ProgramsGrid from '../../components/home/ProgramsGrid';
import TrainersPreview from '../../components/home/TrainersPreview';
import PricingPreview from '../../components/home/PricingPreview';
import Testimonials from '../../components/home/Testimonials';
import OurFacilitiesCard from '../../components/cards/OurFacilitiesCard';
import ContactsCard from '../../components/cards/ContactsCard';
import Icon from '../../components/common/Icon';
import { Contacts, facilities, galleryImages } from '../../data/data';

const ABOUT_HIGHLIGHTS = [
  { icon: 'dumbbell', title: 'Modern Equipment', sub: 'Latest Machines' },
  { icon: 'idCard', title: 'Expert Trainers', sub: 'Certified Coaches' },
  { icon: 'clock', title: 'Open 24×7', sub: 'Flexible Timing' },
  { icon: 'heartPulse', title: 'Healthy Lifestyle', sub: 'Nutrition Support' },
];

/*
  Section sequence:
   1. Hero            — the hook
   2. StatsCounter    — trust numbers
   3. Features        — why choose us
   4. Facilities      — what's on the floor
   5. Classes         — what you'll do
   6. Trainers        — who coaches you
   7. Plans           — what it costs
   8. Gallery         — see it for yourself
   9. Testimonials    — social proof
  10. About           — who we are
  11. Contact         — get in touch

  Every section shares the same rhythm: py-20 lg:py-24, an
  mx-auto max-w-7xl px-6 lg:px-8 container, a centred heading block
  (badge → h2 → subtitle) and mt-12 before the content grid.
*/
function Home() {
  return (
    <>
      {/* 1 — HERO */}
      <Hero />

      {/* 2 — STATS */}
      <StatsCounter />

      {/* 3 — WHY CHOOSE US */}
      <Features />

      {/* 4 — FACILITIES */}
      <section id="facilities" className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/strength.jpg"
            className="h-full w-full object-cover opacity-25"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#5c1806]/50" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Our Facilities
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Built For Every <span className="text-[#E02D00]">Kind Of Training</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Dedicated zones for strength, cardio, coaching and recovery — across three floors.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {facilities.map((facility) => (
              <OurFacilitiesCard
                key={facility.id}
                img={facility.img}
                title={facility.title}
                desc={facility.desc}
                icon={facility.icon}
                label={facility.label}
                sub={facility.sub}
              />
            ))}
          </div>
        </div>
      </section>

      {/* 5 — CLASSES */}
      <ProgramsGrid />

      {/* 6 — TRAINERS */}
      <TrainersPreview />

      {/* 7 — PLANS */}
      <PricingPreview />

      {/* 8 — GALLERY */}
      <section id="gallery" className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(224,45,0,0.12),_transparent_45%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Gallery
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              Take A Look <span className="text-[#E02D00]">Inside</span>
            </h2>
            <p className="mt-4 text-slate-400">
              Three floors of premium equipment, dedicated studios and recovery space.
            </p>
          </div>

          {/* First tile spans two rows on desktop */}
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-4 lg:grid-cols-4">
            {galleryImages.slice(0, 5).map((image, index) => (
              <Link
                key={image.id}
                to="/gallery"
                className={`group relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:border-[#E02D00]/60 hover:shadow-[0_0_35px_rgba(224,45,0,.25)] ${
                  index === 0 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                <span className="absolute right-3 top-3 flex h-8 w-8 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Icon name="search" className="h-3.5 w-3.5" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E02D00]">
                    {image.category}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold text-white">{image.title}</h3>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              to="/gallery"
              className="group inline-flex items-center gap-2 rounded-lg border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              View Full Gallery
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>

      {/* 9 — TESTIMONIALS */}
      <Testimonials />

      {/* 10 — ABOUT */}
      <section id="about" className="relative overflow-hidden bg-black py-20 text-white lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/personal-training.jpg"
            className="h-full w-full object-cover opacity-25"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.18),_transparent_45%)]" />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Image */}
            <div className="relative">
              <img
                src="/images/gallery/yoga.jpg"
                className="w-full rounded-3xl object-cover shadow-2xl"
                alt="Inside Iron Fitness"
              />

              <div className="absolute -left-4 top-8 flex items-center gap-3 rounded-2xl border border-white/10 bg-black/80 px-5 py-4 backdrop-blur-md">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                  <Icon name="trophy" className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xl font-black">12 Years</p>
                  <p className="text-[11px] uppercase tracking-wider text-slate-400">
                    Of Serving Noida
                  </p>
                </div>
              </div>
            </div>

            {/* Copy */}
            <div>
              <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
                About Us
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
                The Most Trusted <span className="text-[#E02D00]">Gym In Noida</span>
              </h2>

              <p className="mt-5 leading-7 text-slate-400">
                At <strong className="text-white">IRON FITNESS</strong>, we believe fitness is more
                than lifting weights — it&apos;s about building confidence, discipline and a
                healthier lifestyle.
              </p>

              <p className="mt-4 leading-7 text-slate-400">
                Our certified trainers, premium equipment and supportive environment help thousands
                of members reach their goals every year.
              </p>

              <div className="mt-8 grid gap-5 sm:grid-cols-2">
                {ABOUT_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="flex items-center gap-3">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                      <Icon name={item.icon} className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-white">{item.title}</h3>
                      <p className="text-sm text-slate-400">{item.sub}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="group mt-9 inline-flex items-center gap-3 rounded-lg bg-[#E02D00] px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
              >
                Read Our Story
                <Icon
                  name="arrowRight"
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 11 — CONTACT */}
      <section id="contact" className="relative overflow-hidden bg-black py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/cardio.jpg"
            className="h-full w-full object-cover opacity-20"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#5c1806]/50" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Copy */}
            <div>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-[#E02D00]" />
                <p className="text-xs font-semibold uppercase tracking-[5px] text-[#E02D00]">
                  Let&apos;s Connect
                </p>
              </div>

              <h2 className="mt-4 text-4xl font-black uppercase leading-[0.95] text-white lg:text-5xl">
                We&apos;re Here
                <br />
                <span className="text-[#E02D00]">For You!</span>
              </h2>

              <p className="mt-5 max-w-lg leading-7 text-slate-400">
                Questions about membership, training plans or your first visit? Reach the Iron
                Fitness team directly — no ticket queues, no hold music.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="tel:+919876543210"
                  className="inline-flex items-center gap-3 rounded-lg bg-[#E02D00] px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
                >
                  <Icon name="phone" className="h-4 w-4" />
                  Call Us
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 rounded-lg border border-white/20 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
                >
                  <Icon name="mail" className="h-4 w-4" />
                  Send A Message
                </Link>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E02D00] opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E02D00]" />
                </span>
                Front desk is open now
              </div>
            </div>

            {/* Contact cards */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {Contacts.map((contact) => (
                <ContactsCard
                  key={contact.id}
                  icon={contact.icon}
                  title={contact.title}
                  lines={contact.lines}
                  breakWords={contact.breakWords}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
