import { useState } from 'react';
import { ArrowDownLeft, Download, Tv } from 'lucide-react';
import heroCinemaImg from '../assets/images/hero_cinema_showcase_1797869512500.jpg';
import { APP_CONFIG } from '../config/appConfig';

interface HeroSectionProps {
  onDownloadClick: () => void;
}

const PROOF_METRICS = [
  { value: `${APP_CONFIG.totalSources}`, label: 'مصدراً متكاملاً للبث' },
  { value: '0', label: 'إعلانات أو نوافذ منبثقة' },
  { value: '4K', label: 'أعلى دقة عرض مدعومة' },
  { value: '100%', label: 'مجاني دون اشتراك شهري' },
];

export function HeroSection({ onDownloadClick }: HeroSectionProps) {
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  return (
    <section id="top" className="relative pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Text column */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="mb-4 text-sm font-medium text-amber-400">
              تطبيق البث الشامل للهواتف والتلفاز الذكي
            </p>

            <h1 className="font-display text-[clamp(2.25rem,4.4vw,3.65rem)] font-bold leading-[1.18] tracking-tight text-white">
              أفلام، مسلسلات وأنمي في تطبيق واحد مجاني
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-neutral-300 sm:text-lg">
              استمتع بتجربة مشاهدة سريعة وخالية تماماً من الإعلانات عبر{' '}
              <span className="font-semibold text-white tabular-nums">
                {APP_CONFIG.totalSources} مصدراً
              </span>{' '}
              موزعة بين السينما العالمية والعربية والمسلسلات والأنمي مع ترجمة عربية
              متكاملة ودعم كامل للأجهزة الذكية.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onDownloadClick}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg bg-amber-500 px-6 py-3 text-sm font-semibold text-[#07090E] whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400 sm:text-base"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تحميل APK للأندرويد</span>
              </button>

              <a
                href="#install"
                className="inline-flex min-h-[48px] items-center gap-2 px-2 py-2 text-sm font-medium text-neutral-200 whitespace-nowrap shrink-0 transition-colors hover:text-amber-400 sm:text-base"
              >
                <span>طرق التثبيت للتلفاز</span>
                <ArrowDownLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            </div>

            {/* Clean unboxed metadata row */}
            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-white/10 pt-5 text-xs text-neutral-400 sm:text-sm">
              <span>الإصدار <span className="font-mono-num text-neutral-200">{APP_CONFIG.version}</span></span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>الحجم <span className="font-mono-num text-neutral-200">{APP_CONFIG.fileSize}</span></span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>يتطلب <span className="font-mono-num text-neutral-200" dir="ltr">{APP_CONFIG.minAndroid}</span></span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>{APP_CONFIG.releaseDate}</span>
            </div>
          </div>

          {/* Focal 16:9 cinema visual */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded-2xl border border-white/10 bg-[#0E121B] sm:min-h-[340px]">
              {!heroImgFailed ? (
                <img
                  src={heroCinemaImg}
                  alt="تجربة مشاهدة ZYD TV على شاشة التلفاز الذكي والهاتف في غرفة سينما منزلية"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#131926] to-[#080B11] p-8 text-center">
                  <Tv className="mb-3 h-12 w-12 text-amber-500/80" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">ZYD TV</p>
                  <p className="mt-1 text-sm text-neutral-400">
                    مشاهدة منزلية سينمائية عبر الهاتف والتلفاز الذكي
                  </p>
                </div>
              )}

              {/* Subtle bottom scrim for caption contrast */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/90 via-[#07090E]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-sm font-semibold text-white">
                    هاتف · Android TV · Fire TV
                  </p>
                  <p className="mt-0.5 text-xs text-neutral-300">
                    واجهة داكنة مريحة للعين ومتوافقة مع اللمس وجهاز التحكم
                  </p>
                </div>
                <span className="font-mono-num shrink-0 text-sm font-semibold text-amber-400">
                  4K HDR
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width 4-column proof strip */}
        <div className="mt-12 grid grid-cols-2 divide-y divide-white/10 rounded-2xl border border-white/10 bg-[#0B0F17] sm:mt-16 lg:grid-cols-4 lg:divide-y-0 lg:divide-x lg:divide-x-reverse">
          {PROOF_METRICS.map((metric) => (
            <div key={metric.label} className="px-5 py-6 sm:px-7 sm:py-7">
              <p className="font-display font-mono-num text-3xl font-bold tracking-tight text-white sm:text-4xl">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm text-neutral-400">{metric.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
