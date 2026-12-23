import { useState, useEffect } from 'react';
import { Menu, X, Users } from 'lucide-react';

interface NavbarProps {
  onPortalClick: () => void;
}

const navLinks = [
  { href: '#hero', label: 'الرئيسية' },
  { href: '#about', label: 'عن الكشافة' },
  { href: '#groups', label: 'المجموعات' },
  { href: '#events', label: 'الفعاليات' },
  { href: '#gallery', label: 'المعرض' },
  { href: '#news', label: 'الأخبار' },
  { href: '#contact', label: 'اتصل بنا' },
];

export default function Navbar({ onPortalClick }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-lg shadow-lg border-b border-gray-100' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-700 flex items-center justify-center shadow-lg shadow-emerald-200 group-hover:scale-105 transition-transform">
              <span className="text-white text-lg font-bold">⚜</span>
            </div>
            <div className="hidden sm:block">
              <p className={`font-bold text-sm leading-tight transition-colors ${scrolled ? 'text-gray-900' : 'text-white'}`}>
                كشافة القديس مارجرجس
              </p>
              <p className={`text-xs transition-colors ${scrolled ? 'text-emerald-600' : 'text-emerald-300'}`}>
                كفر الدوار
              </p>
            </div>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  scrolled
                    ? 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50'
                    : 'text-white/90 hover:text-white hover:bg-white/10'
                }`}
              >
                {l.label}
              </a>
            ))}
          </nav>

          {/* Auth */}
          <div className="flex items-center gap-2">
            <button
              onClick={onPortalClick}
              className="hidden sm:flex items-center gap-2 bg-amber-400 hover:bg-amber-500 text-emerald-950 px-4 py-2 rounded-xl text-sm font-extrabold transition-all hover:-translate-y-0.5 shadow-lg"
            >
              <Users size={15} /> بوابة الأقسام
            </button>

            <button
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled ? 'text-gray-700 hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setOpen(!open)}
              aria-label="toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {open && (
          <div className="lg:hidden border-t border-white/10 bg-white rounded-b-2xl shadow-xl pb-4">
            <nav className="flex flex-col gap-1 p-4">
              {navLinks.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-700 font-medium text-sm transition-colors"
                >
                  {l.label}
                </a>
              ))}
              <button
                onClick={() => { onPortalClick(); setOpen(false); }}
                className="mt-2 w-full bg-emerald-600 text-white px-4 py-3 rounded-xl font-semibold text-sm"
              >
                بوابة الأقسام
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
