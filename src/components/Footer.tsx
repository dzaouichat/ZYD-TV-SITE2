import { BrandMark } from './BrandMark';
import { APP_CONFIG } from '../config/appConfig';

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#06080C] py-12">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <BrandMark size="md" />
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-neutral-400">
              تطبيق مجاني لمشاهدة الأفلام والمسلسلات والأنمي بدون إعلانات عبر{' '}
              {APP_CONFIG.totalSources} مصدراً متكاملاً.
            </p>
          </div>

          <nav
            aria-label="روابط التذييل"
            className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-neutral-400"
          >
            <a href="#features" className="whitespace-nowrap transition-colors hover:text-white">
              المميزات
            </a>
            <a href="#library" className="whitespace-nowrap transition-colors hover:text-white">
              المكتبة
            </a>
            <a href="#sources" className="whitespace-nowrap transition-colors hover:text-white">
              المصادر
            </a>
            <a href="#install" className="whitespace-nowrap transition-colors hover:text-white">
              التثبيت
            </a>
            <a href="#faq" className="whitespace-nowrap transition-colors hover:text-white">
              الأسئلة
            </a>
          </nav>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <span className="font-mono-num">{year}</span> {APP_CONFIG.appName}. جميع الحقوق
            محفوظة.
          </p>
          <p>
            الإصدار <span className="font-mono-num text-neutral-400">{APP_CONFIG.version}</span>{' '}
            · {APP_CONFIG.releaseDate}
          </p>
        </div>
      </div>
    </footer>
  );
}
