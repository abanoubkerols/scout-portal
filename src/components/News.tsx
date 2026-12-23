import { useEffect, useState } from 'react';
import { Calendar, Tag, ArrowRight } from 'lucide-react';
import { getPublishedNewsPosts } from '../data/mockData';
import type { NewsPost } from '../types';

export default function News() {
  const [posts, setPosts] = useState<NewsPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setPosts(getPublishedNewsPosts().slice(0, 3));
    setLoading(false);
  }, []);

  return (
    <section id="news" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between gap-4 mb-14">
          <div>
            <span className="inline-block bg-rose-100 text-rose-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              الأخبار والإعلانات
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              آخر الأخبار
            </h2>
          </div>
          {/* <button className="flex items-center gap-2 text-emerald-600 hover:text-emerald-800 font-bold text-sm">
            عرض الكل <ArrowRight size={16} />
          </button> */}
        </div>

        {loading ? (
          <div className="grid md:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => <div key={i} className="bg-gray-100 rounded-3xl h-72 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((p, i) => (
              <article
                key={p.id}
                className={`rounded-3xl overflow-hidden border hover:-translate-y-1 transition-all group cursor-pointer ${
                  i === 0 ? 'md:col-span-1 border-gray-100 shadow-sm hover:shadow-xl' : 'border-gray-100 shadow-sm hover:shadow-xl'
                }`}
              >
                {p.cover_image && (
                  <div className="h-48 overflow-hidden">
                    <img
                      src={p.cover_image}
                      alt={p.title_ar}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                )}
                <div className="p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
                      <Tag size={10} /> {p.category}
                    </span>
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <Calendar size={10} />
                      {new Date(p.published_at).toLocaleDateString('ar-EG', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </span>
                  </div>
                  <h3 className="font-extrabold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors line-clamp-2">
                    {p.title_ar}
                  </h3>
                  {p.excerpt_ar && (
                    <p className="text-gray-500 text-sm leading-relaxed line-clamp-3">{p.excerpt_ar}</p>
                  )}
                  <div className="mt-4 flex items-center gap-1 text-emerald-600 text-sm font-bold">
                    اقرأ أكثر <ArrowRight size={14} />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
