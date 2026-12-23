import { Facebook, MessageCircle, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center">
                <span className="text-white text-lg font-bold">⚜</span>
              </div>
              <div>
                <p className="font-bold text-white">كشافة القديس مارجرجس</p>
                <p className="text-emerald-400 text-xs">كفر الدوار</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              نبني قادة محبين ومبدعين من أطفالنا من خلال الأنشطة الكشفية الممتعة المستوحاة من قيمنا المسيحية.
            </p>
            <div className="flex gap-3 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=61554914500971"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors"
              >
                <Facebook size={16} />
              </a>
              <a
                href="https://wa.me/201234567890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 bg-white/10 hover:bg-green-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <MessageCircle size={16} />
              </a>
              <a
                href="mailto:stgeorge.scouts@example.com"
                className="w-9 h-9 bg-white/10 hover:bg-red-500 rounded-xl flex items-center justify-center transition-colors"
              >
                <Mail size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">روابط سريعة</h4>
            <ul className="space-y-2.5">
              {[
                ['#about', 'عن الكشافة'],
                ['#groups', 'المجموعات'],
                ['#events', 'الفعاليات'],
                ['#gallery', 'المعرض'],
                ['#badges', 'الشارات'],
                ['#faq', 'الأسئلة الشائعة'],
              ].map(([href, label]) => (
                <li key={label}>
                  <a href={href} className="text-gray-400 hover:text-emerald-400 text-sm transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm text-white mb-4">اتصل بنا</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Phone size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                01234567890
              </li>
              <li className="flex items-start gap-2 text-gray-400 text-sm">
                <Mail size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                stgeorge.scouts@example.com
              </li>
              <li className="text-gray-400 text-sm">
                كنيسة القديس مارجرجس، كفر الدوار، مصر
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-500 text-sm">
            © 2026 كشافة القديس مارجرجس — كفر الدوار. جميع الحقوق محفوظة.
          </p>
          <p className="text-gray-600 text-xs">
            St. George Church Scouts — Kafr El Dawar
          </p>
        </div>
      </div>
    </footer>
  );
}
