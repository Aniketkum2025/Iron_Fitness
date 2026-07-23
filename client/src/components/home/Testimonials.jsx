import Icon from '../common/Icon.jsx';
import { testimonials } from '../../data/data.js';

// Member reviews — social proof under the gallery strip.
function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="absolute inset-0">
        <img
          src="/images/gallery/strength.jpg"
          className="h-full w-full object-cover opacity-20"
          alt=""
        />
      </div>
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-[#5c1806]/50" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Testimonials
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            What Our <span className="text-[#E02D00]">Members Say</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Real results from people who train on this floor every week.
          </p>
        </div>

        {/* Reviews */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((review) => (
            <figure
              key={review.id}
              className="group relative flex flex-col rounded-2xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#E02D00]/60 hover:shadow-[0_0_40px_rgba(224,45,0,.22)]"
            >
              {/* Quote mark */}
              <Icon name="quote" className="h-8 w-8 text-[#E02D00]/40" />

              {/* Rating */}
              <div className="mt-4 flex items-center gap-1">
                {Array.from({ length: review.rating }, (_, index) => (
                  <Icon
                    key={`${review.id}-star-${index + 1}`}
                    name="sparkles"
                    className="h-4 w-4 text-[#E02D00]"
                  />
                ))}
              </div>

              <blockquote className="mt-4 flex-1 leading-7 text-slate-300">
                “{review.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                <img
                  src={review.img}
                  alt={review.name}
                  loading="lazy"
                  className="h-12 w-12 rounded-full border border-white/15 object-cover"
                />
                <div>
                  <p className="font-bold text-white">{review.name}</p>
                  <p className="text-xs text-slate-400">{review.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
