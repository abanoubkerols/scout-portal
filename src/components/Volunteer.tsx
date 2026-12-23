import { UserPlus, Heart, Star, ArrowRight } from 'lucide-react';

const opportunities = [
  {
    icon: Star,
    title: 'قائد كشفي',
    desc: 'قُد مجموعة من الشباب وساعدهم في تحقيق إمكاناتهم الكاملة.',
    color: 'text-amber-600 bg-amber-100',
  },
  {
    icon: Heart,
    title: 'متطوع في الفعاليات',
    desc: 'شارك في تنظيم وإدارة الفعاليات والمخيمات والرحلات.',
    color: 'text-rose-600 bg-rose-100',
  },
  {
    icon: UserPlus,
    title: 'مدرب مهارات',
    desc: 'علّم مهارة تمتلكها كالإسعافات أو الطبيعة أو الحرف اليدوية.',
    color: 'text-blue-600 bg-blue-100',
  },
];

export default function Volunteer() {
  return (
    <section id="volunteer" className="py-24 bg-gradient-to-br from-emerald-700 to-emerald-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="inline-block bg-white/15 border border-white/20 text-amber-300 font-bold text-sm px-4 py-1.5 rounded-full mb-6">
              تطوع معنا
            </span>
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              كن جزءًا من صنع الفرق
            </h2>
            <p className="text-emerald-200 text-lg mb-8 leading-relaxed">
              لا يحتاج الأمر سوى بضع ساعات أسبوعيًا لتترك أثرًا حقيقيًا في حياة الأطفال والشباب. قادتنا من أبناء
              المجتمع الكنسي الذين يؤمنون بالتغيير.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-gray-900 font-extrabold px-8 py-4 rounded-2xl transition-all hover:-translate-y-1 shadow-xl shadow-amber-900/30"
            >
              قدّم طلبك الآن <ArrowRight size={18} />
            </a>
          </div>

          <div className="space-y-4">
            {opportunities.map(({ icon: Icon, title, desc, color }) => (
              <div
                key={title}
                className="bg-white/10 hover:bg-white/15 backdrop-blur-sm border border-white/10 rounded-2xl p-5 flex items-start gap-4 transition-all hover:-translate-x-1"
              >
                <div className={`w-12 h-12 ${color} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="font-extrabold text-white mb-1">{title}</h3>
                  <p className="text-emerald-300 text-sm">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
