import { scoutStages } from '../data/stagesData';

export default function ScoutGroups() {
  return (
    <section id="groups" className="py-24 bg-white" dir="rtl">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="inline-block bg-emerald-100 text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            مجموعاتنا
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            خمسة أقسام كشافية لكل مرحلة
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            لكل مرحلة عمرية برنامج مميز يناسب احتياجاتها وطموحاتها وتطورها الشخصي والاجتماعي.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {scoutStages.map((stage) => (
            <div
              key={stage.id}
              className={`${stage.bg} border ${stage.border} rounded-3xl p-6 hover:-translate-y-2 transition-all duration-300 hover:shadow-xl group cursor-pointer`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-14 h-14 bg-gradient-to-br ${stage.color} rounded-2xl flex items-center justify-center text-2xl shadow-lg group-hover:scale-110 transition-transform`}>
                  {stage.icon}
                </div>
                <span className="bg-white text-gray-600 text-xs font-bold px-3 py-1 rounded-full border border-gray-200">
                  {stage.age}
                </span>
              </div>

              <h3 className="font-extrabold text-gray-900 text-lg mb-1">{stage.name}</h3>
              <p className="text-gray-400 text-xs font-medium mb-3">{stage.nameEn}</p>
              <p className="text-gray-600 text-sm leading-relaxed mb-5">{stage.desc}</p>

              <div className="grid grid-cols-2 gap-2 mb-5">
                {stage.features.map((f) => (
                  <span key={f} className="bg-white/80 text-gray-700 text-xs px-2 py-1.5 rounded-lg text-center font-medium border border-white hover:bg-white transition-colors">
                    {f}
                  </span>
                ))}
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-2 mb-4 pt-4 border-t border-current/10">
                {/* <div className="text-center text-xs">
                  <div className="font-bold text-gray-900">{stage.lessons.length}</div>
                  <div className="text-gray-500 text-xs">درس</div>
                </div> */}
                <div className="text-center text-xs">
                  <div className="font-bold text-gray-900">{stage.activities.length}</div>
                  <div className="text-gray-500 text-xs">نشاط</div>
                </div>
                <div className="text-center text-xs">
                  <div className="font-bold text-gray-900">{stage.photos.length}</div>
                  <div className="text-gray-500 text-xs">صورة</div>
                </div>
              </div>

              <a
                href={`#stage/${stage.id}`}
                className={`w-full text-center text-sm font-bold py-2.5 rounded-xl transition-all duration-300 bg-gradient-to-r ${stage.color} text-white hover:shadow-lg block`}
              >
                تعرف أكثر ←
              </a>
            </div>
          ))}
        </div>

        {/* Information Section */}
        <div className="mt-16 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-3xl p-8 border border-emerald-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">ماذا ستكتسب من الانضمام للكشافة؟</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🎯', title: 'مهارات عملية', desc: 'تعلم مهارات تفيدك في الحياة' },
              { icon: '👥', title: 'صداقات قوية', desc: 'تعرف على أصدقاء من أعمار مختلفة' },
              { icon: '🌍', title: 'فهم أعمق', desc: 'اكتشف نفسك والعالم من حولك' },
              { icon: '🚀', title: 'نمو شخصي', desc: 'طور شخصيتك وثقتك بنفسك' },
              { icon: '💪', title: 'مهارات قيادية', desc: 'تعلم قيادة الفريق والمشاريع' },
              { icon: '🤝', title: 'خدمة المجتمع', desc: 'ساهم في خدمة مجتمعك' },
              { icon: '🏆', title: 'إنجازات وأوسمة', desc: 'احصل على شهادات تقدير' },
              { icon: '✨', title: 'تجارب لا تنسى', desc: 'عش تجارب فريدة وممتعة' },
            ].map((benefit, idx) => (
              <div key={idx} className="bg-white rounded-xl p-4 text-center hover:shadow-md transition-shadow">
                <div className="text-3xl mb-2">{benefit.icon}</div>
                <h4 className="font-bold text-gray-900 text-sm mb-1">{benefit.title}</h4>
                <p className="text-xs text-gray-600">{benefit.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
