import { useEffect, useState } from 'react';
import { Calendar, MapPin, Users, ChevronRight } from 'lucide-react';
import { getPublishedEvents } from '../data/mockData';
import type { Event } from '../types';

const typeLabels: Record<string, { label: string; color: string }> = {
  meeting: { label: 'اجتماع', color: 'bg-blue-100 text-blue-700' },
  camp: { label: 'مخيم', color: 'bg-emerald-100 text-emerald-700' },
  trip: { label: 'رحلة', color: 'bg-amber-100 text-amber-700' },
  service: { label: 'خدمة', color: 'bg-rose-100 text-rose-700' },
  church: { label: 'كنسي', color: 'bg-purple-100 text-purple-700' },
  other: { label: 'أخرى', color: 'bg-gray-100 text-gray-700' },
};

function formatDate(d: string) {
  return new Date(d).toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
}

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getPublishedEvents().slice(0, 6);
    setEvents(data);
    setLoading(false);
  }, []);

  return (
    <section id="events" className="py-24 bg-gradient-to-b from-emerald-50/60 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-14">
          <div>
            <span className="inline-block bg-emerald-100 text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
              الفعاليات القادمة
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900">
              تقويم الأنشطة والرحلات
            </h2>
          </div>
          <p className="text-gray-500 md:max-w-xs text-sm">
            انضم إلينا في مغامراتنا ونشاطاتنا القادمة.
          </p>
        </div>

        {loading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-3xl h-56 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {events.map((ev) => {
              const type = typeLabels[ev.event_type] ?? typeLabels.other;
              const date = new Date(ev.event_date);
              return (
                <div
                  key={ev.id}
                  className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-emerald-600 text-white rounded-2xl px-3 py-2 text-center min-w-[60px]">
                      <p className="text-xl font-extrabold leading-none">{date.getDate()}</p>
                      <p className="text-xs text-emerald-200 mt-0.5">
                        {date.toLocaleDateString('ar-EG', { month: 'short' })}
                      </p>
                    </div>
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${type.color}`}>
                      {type.label}
                    </span>
                  </div>

                  <h3 className="font-extrabold text-gray-900 text-lg mb-2 group-hover:text-emerald-700 transition-colors">
                    {ev.title}
                  </h3>

                  {ev.description && (
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{ev.description}</p>
                  )}

                  <div className="space-y-1.5 mb-5">
                    <div className="flex items-center gap-2 text-gray-500 text-xs">
                      <Calendar size={13} className="text-emerald-500" />
                      {formatDate(ev.event_date)}
                      {ev.event_time && ` · ${ev.event_time.slice(0, 5)}`}
                    </div>
                    {ev.location && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <MapPin size={13} className="text-emerald-500" />
                        {ev.location}
                      </div>
                    )}
                    {ev.max_participants && (
                      <div className="flex items-center gap-2 text-gray-500 text-xs">
                        <Users size={13} className="text-emerald-500" />
                        حتى {ev.max_participants} مشارك
                      </div>
                    )}
                  </div>

                  <button className="w-full flex items-center justify-center gap-1.5 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white font-bold py-2.5 rounded-xl transition-all text-sm">
                    تسجيل الحضور <ChevronRight size={14} />
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
