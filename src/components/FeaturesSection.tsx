import { Layers, PlayCircle, ShieldOff, Subtitles } from 'lucide-react';
import { APP_CONFIG } from '../config/appConfig';
import { SOURCE_COUNTS } from '../data/catalogData';

export function FeaturesSection() {
  return (
    <section
      id="features"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-amber-400">لماذا يختار المشاهدون ZYD TV</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white">
            تجربة بث مصممة للبساطة والسرعة
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            بدلاً من التنقل بين مواقع مزدحمة بالإعلانات والروابط التالفة، يجمع لك التطبيق
            المحتوى والمصادر والترجمة في واجهة واحدة منظمة.
          </p>
        </div>

        {/* Asymmetric bento grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          {/* Card 01 — spans 2 columns */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 md:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  01. {APP_CONFIG.totalSources} مصدراً موحداً لبث متواصل
                </h3>
                <Layers className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </div>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-neutral-300 sm:text-base">
                كل فيلم أو مسلسل أو أنمي يرتبط بعدة خوادم بديلة. إذا واجهت بطئاً في أحد
                المصادر، انتقل فوراً إلى خادم آخر دون إغلاق المشغل أو البحث من جديد.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
              <div>
                <p className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  {SOURCE_COUNTS.movies}
                </p>
                <p className="mt-1 text-xs text-neutral-400 sm:text-sm">مصدر أفلام</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  {SOURCE_COUNTS.series}
                </p>
                <p className="mt-1 text-xs text-neutral-400 sm:text-sm">مصدر مسلسلات</p>
              </div>
              <div>
                <p className="font-mono-num text-2xl font-bold text-white sm:text-3xl">
                  {SOURCE_COUNTS.anime}
                </p>
                <p className="mt-1 text-xs text-neutral-400 sm:text-sm">مصدر أنمي</p>
              </div>
            </div>
          </article>

          {/* Card 02 */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  02. صفر إعلانات مزعجة
                </h3>
                <ShieldOff className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                لا إعلانات قبل الفيديو، لا نوافذ منبثقة، ولا تحويلات عشوائية لصفحات خارجية.
                افتح العمل وابدأ المشاهدة مباشرة.
              </p>
            </div>
            <p className="mt-8 border-t border-white/10 pt-4 text-xs text-neutral-400">
              تصفح نظيف · تشغيل فوري · بدون اشتراك
            </p>
          </article>

          {/* Card 03 */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  03. ترجمة عربية متقنة
                </h3>
                <Subtitles className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                دعم كامل للترجمة العربية مع إمكانية تعديل حجم الخط وتوقيته وتغيير الخلفية
                بما يناسب حجم شاشة هاتفك أو تلفازك.
              </p>
            </div>
            <p className="mt-8 border-t border-white/10 pt-4 text-xs text-neutral-400">
              تخصيص الخط · مزامنة يدوية · لغات متعددة
            </p>
          </article>

          {/* Card 04 — spans 2 columns */}
          <article className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 md:col-span-2">
            <div>
              <div className="flex items-center justify-between gap-4">
                <h3 className="font-display text-xl font-semibold text-white">
                  04. مشغل سريع وحفظ تلقائي لآخر مشاهدة
                </h3>
                <PlayCircle className="h-5 w-5 shrink-0 text-amber-400" aria-hidden="true" />
              </div>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-neutral-300 sm:text-base">
                يتذكر التطبيق الدقيقة التي توقفت عندها في كل فيلم وحلقة، ويتيح لك إنشاء
                قائمة مشاهدة لاحقاً وتنظيم مفضلاتك مع دعم كامل لجهاز التحكم عن بُعد في
                أجهزة Android TV و Fire TV.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-4 text-xs text-neutral-400 sm:text-sm">
              <span>استئناف تلقائي</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>تشغيل الحلقة التالية</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>دعم الريموت كنترول</span>
              <span aria-hidden="true" className="text-neutral-600">·</span>
              <span>قائمة المفضلة</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
