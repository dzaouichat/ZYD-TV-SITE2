import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#features', label: 'المميزات' },
  { href: '#library', label: 'المكتبة' },
  { href: '#sources', label: 'المصادر' },
  { href: '#install', label: 'التثبيت' },
  { href: '#faq', label: 'الأسئلة' },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#07090E]/92 backdrop-blur-md border-b border-white/10'
          : 'bg-[#07090E]/80 backdrop-blur-sm border-b border-white/5'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Brand mark */}
        <a
          href="#top"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:rounded-lg"
          aria-label="ZYD TV الصفحة الرئيسية"
        >
          <BrandMark size="md" />
        </a>

        {/* Zone 2: Single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-neutral-300"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative whitespace-nowrap shrink-0 py-1 transition-colors hover:text-white after:absolute after:bottom-0 after:right-0 after:h-[1.5px] after:w-0 after:bg-amber-500 after:transition-all after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="#install"
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-[#07090E] whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>تحميل التطبيق</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-neutral-200 transition-colors hover:bg-white/5 md:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="قائمة الهاتف"
          className="border-t border-white/10 bg-[#0B0E16] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 text-base font-medium text-neutral-200 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-white/10 pt-3">
              <a
                href="#install"
                onClick={handleNavClick}
                className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-amber-400"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تحميل التطبيق</span>
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
