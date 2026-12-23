import { useEffect, useState } from 'react';
import { Trophy, Star } from 'lucide-react';
import { getHallOfFameEntries } from '../data/mockData';
import type { HallOfFameEntry } from '../types';

export default function HallOfFame() {
  const [entries, setEntries] = useState<HallOfFameEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setEntries(getHallOfFameEntries());
    setLoading(false);
  }, []);

  return (
    <section id="halloffame" className="py-24 bg-gray-950 text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-10 text-[200px] font-extrabold text-white leading-none">⭐</div>
      </div>
      <div className="max-w-7xl mx-auto px-6 relative">
        <div className="text-center mb-14">
          <span className="inline-block bg-amber-400/20 border border-amber-400/30 text-amber-300 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            قاعة الشرف
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-3">نجومنا الكشفيون</h2>
          <p className="text-gray-400">أبرز الأعضاء والإنجازات التي نفخر بها.</p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <div key={i} className="bg-white/10 rounded-3xl h-52 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {entries.map((e, i) => (
              <div
                key={e.id}
                className="relative bg-gradient-to-br from-white/10 to-white/5 border border-white/10 rounded-3xl p-6 hover:-translate-y-1 transition-all group"
              >
                {i === 0 && (
                  <div className="absolute -top-3 -right-3 w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center">
                    <Star size={14} className="text-white fill-white" />
                  </div>
                )}
                <div className="flex items-start gap-4 mb-4">
                  {e.photo_url ? (
                    <img src={e.photo_url} alt={e.member_name} className="w-16 h-16 rounded-2xl object-cover" />
                  ) : (
                    <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-amber-600 rounded-2xl flex items-center justify-center">
                      <Trophy size={28} className="text-white" />
                    </div>
                  )}
                  <div>
                    <h3 className="font-extrabold text-white text-lg">{e.member_name}</h3>
                    <p className="text-amber-400 font-semibold text-sm">{e.award_title_ar}</p>
                    {e.period && <p className="text-gray-500 text-xs mt-0.5">{e.period}</p>}
                  </div>
                </div>
                {e.description_ar && (
                  <p className="text-gray-400 text-sm leading-relaxed">{e.description_ar}</p>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
