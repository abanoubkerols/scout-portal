import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const faqs = [
  {
    q: 'ما هي متطلبات الانضمام إلى الكشافة؟',
    a: 'يمكن لأي طفل من سن 6 سنوات فأكثر الانضمام إلى المجموعة المناسبة لعمره. لا يُشترط أي خبرة مسبقة، فقط الرغبة في التعلم والمشاركة.',
  },
  {
    q: 'هل هناك رسوم عضوية؟',
    a: 'نعم، هناك رسوم رمزية سنوية تشمل الزي الكشفي وتغطية نفقات الأنشطة الأساسية. يرجى التواصل مع الإدارة للاستفسار عن الرسوم الحالية.',
  },
  {
    q: 'متى ومكان الاجتماعات الأسبوعية؟',
    a: 'تُعقد الاجتماعات الأسبوعية كل جمعة مساءً في مقر الكشافة بكنيسة القديس مارجرجس - كفر الدوار. يختلف الوقت حسب الفصل الدراسي.',
  },
  {
    q: 'كيف تتم ضمان سلامة الأطفال في المخيمات؟',
    a: 'سلامة أطفالنا هي أولويتنا القصوى. جميع قادتنا مدربون على الإسعافات الأولية، ونلتزم ببروتوكولات السلامة الدولية في جميع رحلاتنا ومخيماتنا. يتطلب كل نشاط خارجي موافقة خطية من ولي الأمر.',
  },
  {
    q: 'كيف يمكنني تسجيل ابني/ابنتي؟',
    a: 'يمكنك التسجيل عبر نموذج الاتصال في هذا الموقع، أو التوجه مباشرة إلى مقر الكشافة خلال أوقات الاجتماعات الأسبوعية. سيتواصل معك أحد القادة لإتمام إجراءات التسجيل.',
  },
  {
    q: 'هل يمكن لأولياء الأمور المشاركة في الأنشطة؟',
    a: 'نرحب بمشاركة أولياء الأمور! يمكنكم حضور الاجتماعات المفتوحة، والمشاركة كمتطوعين في الفعاليات والرحلات، بل والانضمام كقادة مدربين إذا رغبتم في ذلك.',
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className={`border rounded-2xl overflow-hidden transition-all ${open ? 'border-emerald-200 shadow-md' : 'border-gray-100'}`}>
      <button
        className="w-full flex items-center justify-between gap-4 px-6 py-5 text-right"
        onClick={() => setOpen(!open)}
      >
        <span className="font-bold text-gray-900 text-sm">{q}</span>
        {open ? (
          <ChevronUp size={18} className="text-emerald-600 flex-shrink-0" />
        ) : (
          <ChevronDown size={18} className="text-gray-400 flex-shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-6 pb-5">
          <p className="text-gray-600 text-sm leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-emerald-50/40">
      <div className="max-w-3xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-blue-100 text-blue-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            الأسئلة الشائعة
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            أسئلة أولياء الأمور
          </h2>
          <p className="text-gray-500">إجابات على الأسئلة الأكثر شيوعًا.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((f) => (
            <FAQItem key={f.q} {...f} />
          ))}
        </div>
      </div>
    </section>
  );
}
