import { useState } from 'react';
import { MapPin, Phone, Mail, MessageCircle, Facebook, Send } from 'lucide-react';
import { subscribeNewsletter } from '../data/mockData';

export default function Contact() {
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [subError, setSubError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setSubError('');
    const result = subscribeNewsletter(email, name || null);
    setLoading(false);
    if (result.error) {
      setSubError(result.error);
    } else {
      setSubscribed(true);
    }
  }

  return (
    <section id="contact" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <span className="inline-block bg-emerald-100 text-emerald-700 font-bold text-sm px-4 py-1.5 rounded-full mb-4">
            تواصل معنا
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-3">
            نسعد بسؤالك وانضمامك
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            لأي استفسار عن التسجيل أو التطوع أو الأنشطة، تواصل معنا.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: contact info + Google Form */}
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-emerald-700 to-emerald-900 rounded-3xl p-8 text-white">
              <h3 className="font-extrabold text-xl mb-6">معلومات الاتصال</h3>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                    <MapPin size={18} className="text-amber-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">العنوان</p>
                    <p className="text-emerald-200 text-sm">كنيسة القديس مارجرجس، كفر الدوار، مصر</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Phone size={18} className="text-amber-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">الهاتف</p>
                    <a href="tel:+201234567890" className="text-emerald-200 text-sm hover:text-white">+20 123 456 7890</a>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-white/15 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Mail size={18} className="text-amber-300" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">البريد الإلكتروني</p>
                    <a href="mailto:stgeorge.scouts@example.com" className="text-emerald-200 text-sm hover:text-white">stgeorge.scouts@example.com</a>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10">
                <p className="font-semibold mb-4 text-sm">تابعنا على</p>
                <div className="flex gap-3">
                  <a
                    href="https://www.facebook.com/profile.php?id=61554914500971"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/15 hover:bg-blue-600 rounded-xl flex items-center justify-center transition-colors"
                  >
                    <Facebook size={18} className="text-white" />
                  </a>
                  <a
                    href="https://wa.me/201222623186"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-white/15 hover:bg-green-500 rounded-xl flex items-center justify-center transition-colors"
                  >
                    <MessageCircle size={18} className="text-white" />
                  </a>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            {/* <div className="bg-amber-50 border border-amber-200 rounded-3xl p-6">
              <h3 className="font-extrabold text-gray-900 mb-2">اشترك في نشرتنا البريدية</h3>
              <p className="text-gray-500 text-sm mb-4">احصل على آخر الأخبار والفعاليات في بريدك.</p>
              {subscribed ? (
                <div className="bg-emerald-100 text-emerald-700 rounded-xl px-4 py-3 text-sm font-semibold text-center">
                  شكرًا! تم تسجيلك بنجاح ✓
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-3">
                  <input
                    type="text"
                    placeholder="اسمك (اختياري)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full border border-amber-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
                  />
                  <input
                    type="email"
                    required
                    placeholder="بريدك الإلكتروني"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-amber-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
                  />
                  {subError && <p className="text-red-600 text-xs">{subError}</p>}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl transition-colors disabled:opacity-60 text-sm"
                  >
                    <Send size={14} /> {loading ? 'جارٍ الاشتراك...' : 'اشتراك'}
                  </button>
                </form>
              )}
            </div> */}
          </div>

          {/* Right: Google Form */}
          <div className="bg-white border border-gray-100 rounded-3xl shadow-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-extrabold text-gray-900">نموذج التسجيل المباشر</h3>
              <p className="text-gray-500 text-sm">سجّل ابنك عبر نموذج Google المدمج.</p>
            </div>
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSf_0-sGU9A8Nj8fa0usZ91GSBfvQX5IBE5NZu-9O0jyr7NKDA/viewform"
              title="نموذج التسجيل"
              loading="lazy"
              className="w-full"
              style={{ minHeight: '500px', border: 'none' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
