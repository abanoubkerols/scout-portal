import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: 200, suffix: '+', label: 'عضو نشط', icon: '👥' },
  { value: 15, suffix: '', label: 'قائد متطوع', icon: '🏆' },
  { value: 60, suffix: '+', label: 'نشاط سنوي', icon: '📅' },
  { value: 10, suffix: '+', label: 'سنوات خدمة', icon: '⭐' },
  { value: 35, suffix: '+', label: 'مشروع مجتمعي', icon: '🤝' },
];

function useCountUp(target: number, active: boolean, duration = 1800) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let start = 0;
    const step = target / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= target) { setCount(target); clearInterval(timer); }
      else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [active, target, duration]);
  return count;
}

function StatCard({ value, suffix, label, icon, active }: typeof stats[0] & { active: boolean }) {
  const count = useCountUp(value, active);
  return (
    <div className="text-center">
      <div className="text-4xl mb-3">{icon}</div>
      <p className="text-5xl font-extrabold text-white mb-1">
        {count}{suffix}
      </p>
      <p className="text-emerald-300 font-semibold">{label}</p>
    </div>
  );
}

export default function Statistics() {
  const [active, setActive] = useState(false);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setActive(true); },
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="py-24 bg-gradient-to-br from-emerald-700 via-emerald-800 to-emerald-900 relative overflow-hidden">
      {/* decorative */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-amber-400 rounded-full translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <span className="inline-block bg-white/10 border border-white/20 text-amber-300 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            إنجازاتنا
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white">
            أرقام تحكي قصة نجاحنا
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
          {stats.map((s) => (
            <StatCard key={s.label} {...s} active={active} />
          ))}
        </div>
      </div>
    </section>
  );
}
