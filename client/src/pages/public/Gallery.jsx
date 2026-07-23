import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import { galleryCategories, galleryImages } from '../../data/data.js';

/* ------------------------------------------------------------------
   Lightbox — keyboard navigable, closes on backdrop click or Esc
------------------------------------------------------------------ */
function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const image = images[index];

  // Arrow keys / Esc, and lock background scroll while open
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
      if (event.key === 'ArrowLeft') onPrev();
      if (event.key === 'ArrowRight') onNext();
    };

    document.addEventListener('keydown', onKeyDown);

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95 p-4 backdrop-blur-sm sm:p-6"
      onClick={onClose}
    >
      {/* Close */}
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] sm:right-6 sm:top-6"
      >
        <Icon name="close" className="h-5 w-5" />
      </button>

      {/* Prev */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
        className="absolute left-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] sm:left-6 sm:h-12 sm:w-12"
      >
        <Icon name="arrowLeft" className="h-5 w-5" />
      </button>

      {/* Next */}
      <button
        type="button"
        onClick={(event) => {
          event.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
        className="absolute right-3 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#E02D00] hover:bg-[#E02D00] sm:right-6 sm:h-12 sm:w-12"
      >
        <Icon name="arrowRight" className="h-5 w-5" />
      </button>

      {/* Image */}
      <figure
        className="flex max-h-full w-full max-w-5xl flex-col items-center"
        onClick={(event) => event.stopPropagation()}
      >
        <img
          src={image.src}
          alt={image.title}
          className="max-h-[72vh] w-auto max-w-full rounded-2xl object-contain shadow-2xl"
        />

        <figcaption className="mt-5 flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="rounded-full border border-[#E02D00]/60 bg-[#E02D00]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#E02D00]">
            {image.category}
          </span>
          <h2 className="text-lg font-bold text-white">{image.title}</h2>
          <span className="text-sm text-slate-500">
            {index + 1} / {images.length}
          </span>
        </figcaption>
      </figure>
    </div>
  );
}

/* ------------------------------------------------------------------
   GALLERY PAGE
------------------------------------------------------------------ */
function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered = useMemo(
    () =>
      activeCategory === 'All'
        ? galleryImages
        : galleryImages.filter((image) => image.category === activeCategory),
    [activeCategory]
  );

  // Switching category while the lightbox is open would leave a stale index
  const selectCategory = (category) => {
    setActiveCategory(category);
    setLightboxIndex(null);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(
    () => setLightboxIndex((current) => (current - 1 + filtered.length) % filtered.length),
    [filtered.length]
  );

  const showNext = useCallback(
    () => setLightboxIndex((current) => (current + 1) % filtered.length),
    [filtered.length]
  );

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img src="/images/gallery/yoga.jpg" className="h-full w-full object-cover" alt="" />
        </div>
        <div className="absolute inset-0 bg-black/85" />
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

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-44">
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Link to="/home" className="transition hover:text-white">
              Home
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <span className="text-[#E02D00]">Gallery</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Gallery
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            Take A Look <span className="text-[#E02D00]">Inside</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Three floors, premium equipment and dedicated studios for strength, cardio and recovery.
            Tap any photo to view it full size.
          </p>
        </div>
      </section>

      {/* ============================= GRID =============================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          {/* Category filter */}
          <div className="flex flex-wrap justify-center gap-2.5">
            {galleryCategories.map((category) => {
              const isActive = category === activeCategory;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  aria-pressed={isActive}
                  className={`rounded-full border px-5 py-2 text-sm font-semibold transition-all duration-300 ${
                    isActive
                      ? 'border-[#E02D00] bg-[#E02D00] text-white'
                      : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            <span className="font-semibold text-white">{filtered.length}</span> photos
            {activeCategory !== 'All' && (
              <>
                {' '}
                in <span className="text-[#E02D00]">{activeCategory}</span>
              </>
            )}
          </p>

          {/* Masonry-style grid — every 4th tile spans two rows */}
          <div className="mt-8 grid auto-rows-[220px] grid-cols-2 gap-4 lg:grid-cols-4">
            {filtered.map((image, index) => (
              <button
                key={image.id}
                type="button"
                onClick={() => setLightboxIndex(index)}
                aria-label={`View ${image.title}`}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 transition-all duration-500 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.28)] ${
                  index % 4 === 0 ? 'row-span-2' : ''
                }`}
              >
                <img
                  src={image.src}
                  alt={image.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                {/* Hover zoom badge */}
                <span className="absolute right-4 top-4 flex h-9 w-9 translate-y-2 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <Icon name="search" className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-0 bottom-0 p-5 text-left">
                  <span className="text-[10px] font-semibold uppercase tracking-wider text-[#E02D00]">
                    {image.category}
                  </span>
                  <h3 className="mt-1 font-bold text-white">{image.title}</h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* =============================== CTA ============================== */}
      <section className="relative overflow-hidden py-20 lg:py-24">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/cardio.jpg"
            className="h-full w-full object-cover opacity-30"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.25),_transparent_60%)]" />

        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-black uppercase leading-tight text-white sm:text-4xl lg:text-5xl">
            Photos Don&apos;t Do It <span className="text-[#E02D00]">Justice</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-300">
            Book a walkthrough and see the floor for yourself — no appointment needed during opening
            hours.
          </p>

          <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              to="/contact"
              className="group inline-flex items-center justify-center gap-3 rounded-lg bg-[#E02D00] px-8 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ff4d21]"
            >
              Visit The Gym
              <Icon
                name="arrowRight"
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
            <Link
              to="/plans"
              className="inline-flex items-center justify-center gap-3 rounded-lg border border-white/20 px-8 py-4 font-semibold text-white transition-all duration-300 hover:border-[#E02D00] hover:bg-[#E02D00]"
            >
              <Icon name="crown" className="h-4 w-4" />
              View Plans
            </Link>
          </div>
        </div>
      </section>

      {/* ============================ LIGHTBOX ============================ */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          index={lightboxIndex}
          onClose={closeLightbox}
          onPrev={showPrev}
          onNext={showNext}
        />
      )}
    </>
  );
}

export default Gallery;
