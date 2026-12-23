import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    src: 'https://images.pexels.com/photos/2422287/pexels-photo-2422287.jpeg?auto=compress&cs=tinysrgb&w=1600',
    caption: 'رحلات ميدانية تبني روح التعاون والثقة.',
  },
  {
    src: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=1600',
    caption: 'مغامرات في الهواء الطلق تصنع ذكريات لا تُنسى.',
  },
  {
    src: 'https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=1600',
    caption: 'نشاطات خدمة المجتمع تجمع العائلة الكشفية.',
  },
];

export default function Hero() {
  const [current, setCurrent] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  function go(idx: number) {
    if (transitioning) return;
    setTransitioning(true);
    setTimeout(() => {
      setCurrent((idx + slides.length) % slides.length);
      setTransitioning(false);
    }, 400);
  }

  useEffect(() => {
    intervalRef.current = setInterval(() => go(current + 1), 6000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [current]);

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background slides */}
      {slides.map((s, i) => (
        <div
          key={i}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${
            i === current ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ backgroundImage: `url('${s.src}')` }}
        />
      ))}

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
        <div
          className={`inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-300 rounded-full px-4 py-1.5 text-sm font-semibold mb-6 backdrop-blur-sm transition-all duration-500 ${
            transitioning ? 'opacity-0 translate-y-2' : 'opacity-100 translate-y-0'
          }`}
        >
          <span>⚜</span> كشافة كنيسة القديس مارجرجس — كفر الدوار
        </div>

        <h1
          className={`text-4xl md:text-6xl lg:text-7xl font-extrabold leading-tight mb-6 transition-all duration-500 ${
            transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          نبني{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-500">
            قادة المستقبل
          </span>
          <br />
          ونخدم مجتمعنا بإيمان وإبداع
        </h1>

        <p
          className={`text-lg md:text-xl text-white/85 max-w-2xl mx-auto mb-8 leading-relaxed transition-all duration-500 delay-75 ${
            transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          في كفر الدوار، نساعد الأطفال والشباب على اكتشاف روح الخدمة، التعاون، والأخلاق المسيحية من خلال الأنشطة الممتعة والمشوقة.
        </p>

        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-500 delay-150 ${
            transitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'
          }`}
        >
          <a
            href="#contact"
            className="bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-3.5 rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-emerald-900/40 text-base"
          >
            انضم الآن
          </a>
          <a
            href="#groups"
            className="bg-white/15 hover:bg-white/25 backdrop-blur-sm text-white font-bold px-8 py-3.5 rounded-2xl transition-all hover:-translate-y-1 border border-white/30 text-base"
          >
            تعرف على المجموعات
          </a>
        </div>

        {/* Caption */}
        <p className="text-white/60 text-sm italic">{slides[current].caption}</p>

        {/* Slide indicators */}
        <div className="flex justify-center gap-2 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              onClick={() => go(i)}
              className={`h-1.5 rounded-full transition-all ${
                i === current ? 'w-8 bg-amber-400' : 'w-1.5 bg-white/40'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Slide nav buttons */}
      <button
        onClick={() => go(current - 1)}
        className="absolute left-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 hover:bg-white/35 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 z-10"
      >
        <ChevronLeft size={14} />
      </button>
      <button
        onClick={() => go(current + 1)}
        className="absolute right-1 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 hover:bg-white/35 backdrop-blur-sm rounded-full flex items-center justify-center text-white transition-all hover:scale-110 z-10"
      >
        <ChevronRight size={14} />
      </button>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/50 animate-bounce">
        <div className="w-0.5 h-8 bg-white/40 rounded-full" />
      </div>
    </section>
  );
}
