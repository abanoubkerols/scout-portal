import { useEffect, useState } from 'react';
import { Quote } from 'lucide-react';
import { getPublishedTestimonials } from '../data/mockData';
import type { Testimonial } from '../types';

export default function Testimonials() {
  const [items, setItems] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setItems(getPublishedTestimonials());
    setLoading(false);
  }, []);

  return (
    <section className="py-24 bg-gradient-to-b from-emerald-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-emerald-100 text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            قصص النجاح
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">ماذا يقول أعضاؤنا؟</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            شهادات حقيقية من آباء وأعضاء يشاركوننا رحلة البناء.
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <div key={i} className="bg-gray-100 rounded-3xl h-48 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {items.map((t, i) => (
              <div
                key={t.id}
                className={`rounded-3xl p-7 relative ${
                  i % 2 === 0 ? 'bg-white border border-gray-100 shadow-md' : 'bg-emerald-700 text-white'
                }`}
              >
                <Quote
                  size={36}
                  className={`mb-4 opacity-30 ${i % 2 === 0 ? 'text-emerald-600' : 'text-white'}`}
                />
                <p className={`text-sm leading-relaxed mb-6 ${i % 2 === 0 ? 'text-gray-600' : 'text-emerald-100'}`}>
                  {t.content_ar}
                </p>
                <div className="flex items-center gap-3">
                  {t.avatar_url ? (
                    <img src={t.avatar_url} alt={t.name} className="w-11 h-11 rounded-full object-cover" />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
                      {t.name[0]}
                    </div>
                  )}
                  <div>
                    <p className={`font-bold text-sm ${i % 2 === 0 ? 'text-gray-900' : 'text-white'}`}>{t.name}</p>
                    {t.role_label && (
                      <p className={`text-xs ${i % 2 === 0 ? 'text-emerald-600' : 'text-emerald-300'}`}>
                        {t.role_label}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
