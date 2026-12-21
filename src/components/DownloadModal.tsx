import { useEffect } from 'react';
import { Check, Copy, Download, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import { APP_CONFIG } from '../config/appConfig';

interface DownloadModalProps {
  open: boolean;
  onClose: () => void;
}

export function DownloadModal({ open, onClose }: DownloadModalProps) {
  const [copiedCode, setCopiedCode] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const isPlaceholder = APP_CONFIG.apkDownloadUrl.includes('YOUR_USERNAME');

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(APP_CONFIG.downloaderCode);
      setCopiedCode(true);
      window.setTimeout(() => setCopiedCode(false), 2000);
    } catch {
      setCopiedCode(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl border border-white/15 bg-[#0C1018] p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3
              id="download-modal-title"
              className="font-display text-xl font-bold text-white"
            >
              تحميل {APP_CONFIG.appName} للأندرويد
            </h3>
            <p className="mt-1 text-xs text-neutral-400">
              الإصدار <span className="font-mono-num">{APP_CONFIG.version}</span> ·{' '}
              <span className="font-mono-num">{APP_CONFIG.fileSize}</span> ·{' '}
              <span dir="ltr" className="font-mono-num">{APP_CONFIG.minAndroid}</span>
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-neutral-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-5 rounded-xl bg-white/[0.04] p-4 text-sm leading-relaxed text-neutral-300">
          {isPlaceholder ? (
            <p>
              هذه الصفحة جاهزة للرفع على <span className="font-semibold text-white">GitHub Pages</span>.
              بعد رفع ملف APK إلى قسم Releases في مستودعك، استبدل الرابط في الملف{' '}
              <code dir="ltr" className="font-mono text-xs text-amber-400">
                src/config/appConfig.ts
              </code>{' '}
              ليعمل التحميل المباشر فوراً.
            </p>
          ) : (
            <p>
              اضغط على الزر أدناه لبدء تنزيل ملف APK الرسمي على جهازك مباشرة.
            </p>
          )}
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 rounded-xl border border-white/10 px-4 py-3">
          <div>
            <p className="text-xs text-neutral-400">كود Downloader للتلفاز</p>
            <p dir="ltr" className="font-mono-num text-lg font-bold text-amber-400">
              {APP_CONFIG.downloaderCode}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-medium text-white whitespace-nowrap shrink-0 transition-colors hover:bg-white/5"
          >
            {copiedCode ? (
              <>
                <Check className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                <span>تم النسخ</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                <span>نسخ</span>
              </>
            )}
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          {!isPlaceholder ? (
            <a
              href={APP_CONFIG.apkDownloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-amber-400"
            >
              <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>تنزيل APK الآن</span>
            </a>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-amber-500 px-4 py-2.5 text-sm font-semibold text-[#07090E] transition-colors hover:bg-amber-400"
            >
              <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>حسناً، فهمت</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
