import { useEffect, useRef, useState } from 'react';

import Icon from '../common/Icon.jsx';

const STATS = [
  { icon: 'users', value: 4500, suffix: '+', label: 'Active Members' },
  { icon: 'idCard', value: 25, suffix: '+', label: 'Expert Trainers' },
  { icon: 'award', value: 12, suffix: '', label: 'Years of Service' },
  { icon: 'calendarCheck', value: 40, suffix: '+', label: 'Weekly Classes' },
];

/* Counts up from 0 once the strip scrolls into view */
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
    <div className="flex flex-col items-center text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
        <Icon name={stat.icon} className="h-6 w-6" />
      </div>

      <p className="mt-4 text-3xl font-black text-white lg:text-4xl">
        {value.toLocaleString('en-IN')}
        <span className="text-[#E02D00]">{stat.suffix}</span>
      </p>

      <p className="mt-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-400">
        {stat.label}
      </p>
    </div>
  );
}

// Animated trust numbers, sits directly under the hero.
function StatsCounter() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-y border-white/10 bg-black py-14 lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-10 lg:grid-cols-4">
          {STATS.map((stat) => (
            <StatItem key={stat.label} stat={stat} active={visible} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsCounter;
