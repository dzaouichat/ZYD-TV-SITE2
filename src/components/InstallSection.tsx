import { useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Monitor,
  Smartphone,
  Tv,
} from 'lucide-react';
import { QRCodeSVG } from 'qrcode.react';
import { APP_CONFIG } from '../config/appConfig';

type DeviceTab = 'phone' | 'tv' | 'desktop';

interface InstallSectionProps {
  onDownloadClick: () => void;
}

const DEVICE_TABS: { id: DeviceTab; label: string; icon: typeof Smartphone }[] = [
  { id: 'phone', label: 'هاتف أندرويد', icon: Smartphone },
  { id: 'tv', label: 'تلفاز Android TV / Fire TV', icon: Tv },
  { id: 'desktop', label: 'كمبيوتر (ويندوز / ماك)', icon: Monitor },
];

export function InstallSection({ onDownloadClick }: InstallSectionProps) {
  const [activeDevice, setActiveDevice] = useState<DeviceTab>('phone');
  const [copiedCode, setCopiedCode] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  const copyText = async (value: string, type: 'code' | 'url') => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    if (type === 'code') {
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2200);
    } else {
      setCopiedUrl(true);
      window.setTimeout(() => setCopiedUrl(false), 2200);
    }
  };

  return (
    <section
      id="install"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-amber-400">التحميل والتثبيت</p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white">
            ثبّت ZYD TV على جهازك خلال دقيقة واحدة
          </h2>
          <p className="mt-3 text-base leading-relaxed text-neutral-400">
            اختر نوع جهازك لعرض خطوات التثبيت المباشرة، أو امسح رمز QR لتحميل ملف APK
            مباشرة على هاتفك.
          </p>
        </div>

        {/* Device selector tabs */}
        <div
          role="tablist"
          aria-label="اختيار الجهاز"
          className="mt-8 flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-xl border border-white/10 bg-[#0B0F17] p-1 sm:w-fit"
        >
          {DEVICE_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeDevice === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveDevice(tab.id)}
                className={`inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-amber-500 text-[#07090E]'
                    : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <div className="mt-6 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12">
          {/* Primary panel with steps */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 lg:col-span-7">
            {activeDevice === 'phone' && (
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  التثبيت المباشر على هواتف وأجهزة Android اللوحية
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  الطريقة الأسرع للحصول على أحدث إصدار من التطبيق بصيغة APK.
                </p>

                <ol className="mt-6 space-y-4">
                  {[
                    'اضغط على زر "تحميل APK المباشر" بالأسفل لتنزيل الملف.',
                    'افتح الملف بعد اكتمال التحميل، ثم اسمح بالتثبيت من هذا المصدر عند الطلب.',
                    'ثبّت تطبيق ZYD TV وافتحه للاستمتاع بـ 65 مصدراً مجاناً بدون إعلانات.',
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-semibold text-amber-400">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed text-neutral-200">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={onDownloadClick}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-[#07090E] whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>تحميل APK المباشر (v{APP_CONFIG.version})</span>
                  </button>
                  <span className="text-xs text-neutral-400 tabular-nums">
                    {APP_CONFIG.fileSize} · {APP_CONFIG.minAndroid}
                  </span>
                </div>
              </div>
            )}

            {activeDevice === 'tv' && (
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  التثبيت على Android TV و Google TV و Fire TV Stick
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  استخدم تطبيق Downloader لتنزيل التطبيق وتثبيته مباشرة على شاشة التلفاز.
                </p>

                <div className="mt-6 flex flex-col gap-3 rounded-xl bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-xs text-neutral-400">كود تطبيق Downloader</p>
                    <p
                      dir="ltr"
                      className="font-mono-num mt-1 text-2xl font-bold tracking-widest text-amber-400 sm:text-3xl"
                    >
                      {APP_CONFIG.downloaderCode}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyText(APP_CONFIG.downloaderCode, 'code')}
                    className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-white/15 bg-[#07090E] px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-amber-500/60"
                  >
                    {copiedCode ? (
                      <>
                        <Check className="h-4 w-4 text-amber-400" aria-hidden="true" />
                        <span>تم النسخ</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>نسخ الكود</span>
                      </>
                    )}
                  </button>
                </div>

                <ol className="mt-6 space-y-4">
                  {[
                    'ثبّت تطبيق "Downloader by AFTVnews" من متجر جهاز التلفاز.',
                    'فعّل خيار تثبيت التطبيقات غير المعروفة لتطبيق Downloader من الإعدادات.',
                    `أدخل الكود ${APP_CONFIG.downloaderCode} واضغط Go لبدء التحميل والتثبيت.`,
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-semibold text-amber-400">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed text-neutral-200">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {activeDevice === 'desktop' && (
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  التشغيل على الكمبيوتر (Windows / macOS)
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">
                  يمكنك تشغيل نسخة APK بسهولة على الحاسوب عبر أي محاكي أندرويد حديث.
                </p>

                <ol className="mt-6 space-y-4">
                  {[
                    'حمّل ملف APK الرسمي لتطبيق ZYD TV باستخدام الزر بالأسفل.',
                    'ثبّت محاكي أندرويد مثل BlueStacks أو LDPlayer أو Windows Subsystem.',
                    'اسحب ملف APK داخل نافذة المحاكي ليتم تثبيت التطبيق وتشغيله فوراً.',
                  ].map((step, index) => (
                    <li key={step} className="flex items-start gap-3.5 text-sm sm:text-base">
                      <span className="font-mono-num mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-white/10 text-xs font-semibold text-amber-400">
                        {index + 1}
                      </span>
                      <span className="leading-relaxed text-neutral-200">{step}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-white/10 pt-6">
                  <button
                    type="button"
                    onClick={onDownloadClick}
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-amber-500 px-6 py-2.5 text-sm font-semibold text-[#07090E] whitespace-nowrap shrink-0 transition-colors hover:bg-amber-400"
                  >
                    <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>تحميل ملف APK</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Side QR + Share link card */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h3 className="font-display text-lg font-bold text-white">
                امسح الرمز للتحميل من الهاتف
              </h3>
              <p className="mt-1.5 text-sm text-neutral-400">
                وجّه كاميرا هاتفك نحو الرمز لفتح رابط تحميل ZYD TV مباشرة.
              </p>

              <div className="mt-6 flex justify-center">
                <div className="inline-flex rounded-xl bg-white p-4">
                  <QRCodeSVG
                    value={APP_CONFIG.apkDownloadUrl}
                    size={160}
                    level="M"
                    bgColor="#FFFFFF"
                    fgColor="#07090E"
                    aria-label="رمز QR لتحميل تطبيق ZYD TV"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5">
              <p className="text-xs text-neutral-400">رابط التحميل السريع</p>
              <div className="mt-2 flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="truncate font-mono text-xs text-neutral-200 sm:text-sm"
                >
                  {APP_CONFIG.shortDownloadUrl}
                </span>
                <button
                  type="button"
                  onClick={() => copyText(APP_CONFIG.shortDownloadUrl, 'url')}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:border-amber-500/60"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                      <span>تم النسخ</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>نسخ الرابط</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
