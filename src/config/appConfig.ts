/**
 * ملف الإعدادات المركزي لتطبيق ZYD TV
 * عدّل الروابط والبيانات هنا فقط قبل رفع الموقع إلى GitHub Pages.
 */
export const APP_CONFIG = {
  appName: 'ZYD TV',
  version: '2.4.0',
  releaseDate: 'ديسمبر 2026',
  fileSize: '28.4 MB',
  minAndroid: 'Android 7.0+',
  totalSources: 65,

  // ضع رابط ملف APK المباشر هنا (مثلاً من GitHub Releases)
  apkDownloadUrl: 'https://github.com/YOUR_USERNAME/zyd-tv/releases/latest/download/zyd-tv.apk',

  // كود التحميل لتطبيق Downloader على Android TV و Fire TV
  downloaderCode: '4928170',

  // أمر التثبيت السريع أو رابط الصفحة المختصر للمشاركة
  shortDownloadUrl: 'https://YOUR_USERNAME.github.io/zyd-tv/',

  // روابط التواصل والدعم (اختيارية — عدّلها لروابطك الحقيقية)
  githubRepoUrl: 'https://github.com/YOUR_USERNAME/zyd-tv',
  telegramChannelUrl: 'https://t.me/ZYD_TV',
  supportEmail: 'support@zydtv.app',

  // يتم تحديث هذا الخيار تلقائياً عند تغيير الروابط أعلاه
  isTemplateUrl: true,
} as const;
