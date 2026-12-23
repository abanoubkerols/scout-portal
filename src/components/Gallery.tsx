import { useEffect, useState, useRef } from 'react';
import { X, ChevronLeft, ChevronRight, Grid3X3 } from 'lucide-react';
import { galleryItems } from '../data/mockData';
import type { GalleryItem } from '../types';

const categories = [
  { key: 'all', label: 'الكل' },
  { key: 'camps', label: 'المخيمات' },
  { key: 'trips', label: 'الرحلات' },
  { key: 'meetings', label: 'الاجتماعات' },
  { key: 'service', label: 'الخدمة' },
  { key: 'competitions', label: 'المسابقات' },
];

export default function Gallery() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [filtered, setFiltered] = useState<GalleryItem[]>([]);
  const [active, setActive] = useState('all');
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const data = galleryItems;
    setItems(data);
    setFiltered(data);
    setLoading(false);
  }, []);

  function filter(cat: string) {
    setActive(cat);
    setFiltered(cat === 'all' ? items : items.filter((i) => i.category === cat));
  }

  function openLightbox(idx: number) {
    setLightbox(idx);
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    setLightbox(null);
    document.body.style.overflow = '';
  }

  function navLightbox(dir: number) {
    if (lightbox === null) return;
    setLightbox((lightbox + dir + filtered.length) % filtered.length);
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightbox === null) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') navLightbox(1);
      if (e.key === 'ArrowLeft') navLightbox(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightbox, filtered]);

  return (
    <section id="gallery" className="py-24 bg-gray-950 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <span className="inline-block bg-amber-400/20 border border-amber-400/30 text-amber-300 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            معرض الصور
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4">لحظاتنا المميزة</h2>
          <p className="text-gray-400">صور من الرحلات، الورش، والفعاليات المجتمعية.</p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => filter(c.key)}
              className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                active === c.key
                  ? 'bg-emerald-500 text-white shadow-lg shadow-emerald-900/40'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white/10 rounded-2xl aspect-square animate-pulse" />
            ))}
          </div>
        ) : (
          <div ref={containerRef} className="columns-2 md:columns-3 lg:columns-4 gap-3 space-y-3">
            {filtered.map((item, idx) => (
              <div
                key={item.id}
                className="break-inside-avoid cursor-pointer rounded-2xl overflow-hidden group relative"
                onClick={() => openLightbox(idx)}
              >
                <img
                  src={item.image_url}
                  alt={item.caption_ar ?? ''}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white text-xs font-semibold">{item.caption_ar}</p>
                  </div>
                  <div className="absolute top-2 right-2">
                    <Grid3X3 size={16} className="text-white/80" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightbox !== null && filtered[lightbox] && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeLightbox}
              className="absolute -top-12 right-0 text-white/70 hover:text-white z-10"
            >
              <X size={28} />
            </button>
            <img
              src={filtered[lightbox].image_url}
              alt={filtered[lightbox].caption_ar ?? ''}
              className="w-full max-h-[80vh] object-contain rounded-2xl"
            />
            {filtered[lightbox].caption_ar && (
              <p className="text-center text-white/70 mt-3 text-sm">{filtered[lightbox].caption_ar}</p>
            )}
            <button
              onClick={() => navLightbox(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => navLightbox(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center text-white"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
