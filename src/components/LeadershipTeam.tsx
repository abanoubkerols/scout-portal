import { useEffect, useState } from 'react';
import { Phone, Mail } from 'lucide-react';
import { getLeadershipTeam } from '../data/mockData';
import type { Leader } from '../types';

export default function LeadershipTeam() {
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [loading, setLoading] = useState(true);
  const sections = leaders.reduce<Array<{ title: string; leaders: Leader[] }>>((groups, leader) => {
    const existing = groups.find((group) => group.title === leader.section_title);
    if (existing) {
      existing.leaders.push(leader);
    } else {
      groups.push({ title: leader.section_title, leaders: [leader] });
    }
    return groups;
  }, []);
  const topSections = sections.filter(
    (section) =>
      section.title === 'الأب الكاهن' ||
      section.title === 'مشرف الخدمة الكشفية'
  );
  const stageSections = sections.filter((section) => !topSections.includes(section));

  const renderLeaderCard = (leader: Leader) => (
    <div
      key={leader.id}
      className="bg-gradient-to-b from-gray-50 to-white border border-gray-100 rounded-3xl overflow-hidden hover:-translate-y-2 transition-transform group shadow-sm hover:shadow-xl"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-100 flex items-center justify-center">
        {leader.photo_url ? (
          <img
            src={leader.photo_url}
            alt={leader.full_name}
            className="block h-auto w-full object-contain transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-emerald-100 to-emerald-200 flex items-center justify-center">
            <span className="text-6xl text-emerald-400">👤</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="p-5">
        <h4 className="font-extrabold text-gray-900 mb-1">{leader.full_name}</h4>
        <p className="text-emerald-600 text-sm font-semibold mb-3">{leader.role_title}</p>
        {leader.bio && (
          <p className="text-gray-500 text-xs leading-relaxed mb-4 line-clamp-3">{leader.bio}</p>
        )}
        {(leader.phone || leader.email) && (
          <div className="flex gap-3">
            {leader.phone && (
              <a
                href={`tel:${leader.phone}`}
                className="flex-1 flex items-center justify-center gap-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-700 hover:text-white text-xs font-bold py-2 rounded-xl transition-all"
              >
                <Phone size={12} /> اتصال
              </a>
            )}
            {leader.email && (
              <a
                href={`mailto:${leader.email}`}
                className="flex-1 flex items-center justify-center gap-1 bg-blue-50 hover:bg-blue-600 text-blue-700 hover:text-white text-xs font-bold py-2 rounded-xl transition-all"
              >
                <Mail size={12} /> مراسلة
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );

  useEffect(() => {
    setLeaders(getLeadershipTeam());
    setLoading(false);
  }, []);

  return (
    <section id="leaders" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-amber-100 text-amber-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            فريق القيادة
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            القادة الذين يصنعون الفرق
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            فريق من المتطوعين الملتزمين يكرسون وقتهم وجهدهم لخدمة أبنائنا الكشافة.
          </p>
        </div>

        {loading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="bg-gray-100 rounded-3xl h-72 animate-pulse" />
            ))}
          </div>
        ) : (
          <div className="space-y-12">
            <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {topSections.map((section) =>
                section.leaders.map((leader) => (
                  <div key={leader.id}>
                    <h3 className="text-lg md:text-xl font-black text-gray-900 text-center mb-4 px-3 py-3 bg-emerald-50 border border-emerald-100 rounded-2xl">
                      {section.title}
                    </h3>
                    {renderLeaderCard(leader)}
                  </div>
                ))
              )}
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
              {stageSections.map((section) => (
                <section
                  key={section.title}
                  className="bg-gray-50 border border-gray-200 rounded-3xl p-6 shadow-sm min-h-[420px]"
                >
                  <h3 className="text-2xl font-black text-gray-900 text-center mb-6 px-4 py-4 bg-white border border-emerald-100 rounded-2xl shadow-sm">
                    {section.title}
                  </h3>
                  <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-5">
                    {section.leaders.map((leader) => renderLeaderCard(leader))}
                  </div>
                </section>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
