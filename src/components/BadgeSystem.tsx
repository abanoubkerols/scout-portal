import { useEffect, useState } from 'react';
import { badgeDefinitions } from '../data/mockData';
import type { BadgeDefinition } from '../types';

const categoryLabels: Record<string, string> = {
  leadership: 'القيادة',
  skills: 'المهارات',
  outdoor: 'المغامرة',
  service: 'الخدمة',
  attendance: 'الحضور',
  faith: 'الإيمان',
  general: 'عام',
};

export default function BadgeSystem() {
  const [badges, setBadges] = useState<BadgeDefinition[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setBadges(badgeDefinitions);
    setLoading(false);
  }, []);

  return (
    <section id="badges" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-amber-100 text-amber-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            نظام الشارات
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            اكسب شاراتك وتطور
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            نظام تحفيزي يكافئ التميز في الحضور، الخدمة، والمهارات القيادية.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => <div key={i} className="bg-gray-100 rounded-3xl h-40 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {badges.map((b) => (
              <div
                key={b.id}
                className="group bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-3xl p-6 hover:shadow-xl hover:-translate-y-1 transition-all"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl shadow-lg shadow-amber-200 group-hover:scale-110 transition-transform">
                    {b.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <h3 className="font-extrabold text-gray-900 truncate">{b.name_ar}</h3>
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5 rounded-full flex-shrink-0">
                        {b.points} نقطة
                      </span>
                    </div>
                    <span className="text-xs text-amber-600 font-semibold bg-amber-50 px-2 py-0.5 rounded-full">
                      {categoryLabels[b.category] ?? b.category}
                    </span>
                  </div>
                </div>
                {b.description_ar && (
                  <p className="text-gray-500 text-sm mt-4 leading-relaxed">{b.description_ar}</p>
                )}
                {b.requirements && (
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <p className="text-xs text-gray-400 font-semibold mb-1">متطلبات الشارة:</p>
                    <p className="text-xs text-gray-600">{b.requirements}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
