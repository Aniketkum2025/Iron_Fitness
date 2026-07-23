import Icon from '../common/Icon.jsx';
import { features } from '../../data/data.js';

// "Why choose us" — six reasons, sits above the facilities showcase.
function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-black py-20 lg:py-24">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(224,45,0,0.12),_transparent_45%)]" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section heading */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Why Iron Fitness
          </span>
          <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
            Everything You Need To <span className="text-[#E02D00]">Stay Fit</span>
          </h2>
          <p className="mt-4 text-slate-400">
            Six reasons members stay with us for years — not months.
          </p>
        </div>

        {/* Grid */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <article
              key={feature.id}
              className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1.5 hover:border-[#E02D00]/60 hover:shadow-[0_0_35px_rgba(224,45,0,.22)]"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00] transition-colors duration-500 group-hover:bg-[#E02D00] group-hover:text-white">
                <Icon name={feature.icon} className="h-6 w-6" />
              </div>

              <div>
                <h3 className="font-bold text-white">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate-400">{feature.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Features;
