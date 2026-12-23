import { CheckCircle2, Heart, Users, Leaf } from 'lucide-react';

const values = [
  { icon: Heart, title: 'الإيمان', desc: 'نعيش قيمنا المسيحية في كل نشاط وكل رحلة.' },
  { icon: Users, title: 'الفريق', desc: 'نتعلم أن نتعاون ونحترم بعضنا البعض.' },
  { icon: CheckCircle2, title: 'المسؤولية', desc: 'نربي جيلاً يحمل المسؤولية ويؤدي واجبه.' },
  { icon: Leaf, title: 'الطبيعة', desc: 'نحافظ على البيئة ونحب الاستكشاف.' },
];

const benefits = [
  'تبني الثقة بالنفس والشخصية القوية',
  'تعزيز روح التعاون والعمل الجماعي',
  'تعميق الرابط مع المجتمع الكنسي',
  'تنمية المسؤولية وحب الطبيعة',
  'اكتساب مهارات الإسعافات الأولية والبقاء',
  'تطوير مهارات القيادة والتنظيم',
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-gradient-to-b from-white to-emerald-50/50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block bg-amber-100 text-amber-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            عن الكشافة
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            رحلة نمو وتعليم داخل المجتمع الكنسي
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            منذ تأسيسها، تعمل كشافة القديس مارجرجس على تنشئة أجيال محبة للخدمة والإيمان.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Left: story + benefits */}
          <div>
            <div className="prose prose-lg text-gray-600 mb-8">
              <p>
                تأسست كشافة القديس مارجرجس في كفر الدوار كامتداد طبيعي لرسالة الكنيسة التعليمية والاجتماعية. على مدار
                سنوات من العطاء، أعددنا مئات الشباب المسيحي على القيم الكشفية الأصيلة: الخدمة، الأخلاق، والانتماء.
              </p>
              <p>
                الكشافة تمنح الأطفال فرصة لتعلم مهارات الحياة، العمل الجماعي، الإيمان، والحفاظ على قيم الخدمة. نحن
                نؤمن أن كل طفل يمكن أن يصبح قائدًا محليًا ملهمًا.
              </p>
            </div>
            <div className="grid sm:grid-cols-2 gap-3">
              {benefits.map((b) => (
                <div key={b} className="flex items-start gap-2.5">
                  <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700 text-sm">{b}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: image collage */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-3">
              <img
                src="https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="scouts meeting"
                className="rounded-2xl object-cover h-48 w-full"
              />
              <img
                src="https://images.pexels.com/photos/699558/pexels-photo-699558.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="scouts camping"
                className="rounded-2xl object-cover h-48 w-full mt-6"
              />
              <img
                src="https://images.pexels.com/photos/6646918/pexels-photo-6646918.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="community service"
                className="rounded-2xl object-cover h-40 w-full -mt-3"
              />
              <img
                src="https://images.pexels.com/photos/2422287/pexels-photo-2422287.jpeg?auto=compress&cs=tinysrgb&w=600"
                alt="camp"
                className="rounded-2xl object-cover h-40 w-full mt-3"
              />
            </div>
            <div className="absolute -bottom-4 -right-4 bg-emerald-600 text-white rounded-2xl p-4 shadow-xl">
              <p className="text-3xl font-extrabold">+52</p>
              <p className="text-xs text-emerald-200">سنوات من العطاء</p>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 hover:-translate-y-1 transition-transform group"
            >
              <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center mb-4 group-hover:bg-emerald-600 transition-colors">
                <Icon size={22} className="text-emerald-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
