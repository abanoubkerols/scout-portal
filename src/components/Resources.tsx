import { useEffect, useState } from 'react';
import { FileText, Download, BookOpen, Music, Shield, Star } from 'lucide-react';
import { getPublishedResources } from '../data/mockData';
import type { Resource } from '../types';

const categoryIcons: Record<string, React.ElementType> = {
  handbook: BookOpen,
  safety: Shield,
  songs: Music,
  firstaid: Star,
  leadership: Star,
  general: FileText,
};

export default function Resources() {
  const [items, setItems] = useState<Resource[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setItems(getPublishedResources());
    setLoading(false);
  }, []);

  return (
    <section id="resources" className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            مكتبة الموارد
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            ملفات ومواد مجانية
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            حمّل الدلائل والمواد التدريبية والأناشيد الكشفية مجانًا.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[...Array(5)].map((_, i) => <div key={i} className="bg-gray-100 rounded-3xl h-36 animate-pulse" />)}
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {items.map((r) => {
              const Icon = categoryIcons[r.category] ?? FileText;
              return (
                <div
                  key={r.id}
                  className="bg-white border border-gray-100 rounded-3xl p-5 flex items-start gap-4 hover:shadow-lg hover:-translate-y-0.5 transition-all group"
                >
                  <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center flex-shrink-0 group-hover:bg-blue-600 transition-colors">
                    <Icon size={20} className="text-blue-600 group-hover:text-white transition-colors" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-sm mb-1 truncate">{r.title_ar}</h3>
                    {r.description_ar && (
                      <p className="text-gray-500 text-xs line-clamp-2 mb-3">{r.description_ar}</p>
                    )}
                    <a
                      href={r.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-600 hover:text-blue-800"
                    >
                      <Download size={12} /> تنزيل ({r.file_type.toUpperCase()})
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
