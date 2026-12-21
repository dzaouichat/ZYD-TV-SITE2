# ZYD TV — الموقع الرسمي

صفحة هبوط وتحميل عصرية متوافقة مع الهواتف والتلفاز الذكي لتطبيق **ZYD TV** لمشاهدة الأفلام والمسلسلات والأنمي مجاناً بدون إعلانات عبر **65 مصدراً متكاملاً**.

## تخصيص روابط التطبيق

قبل نشر الموقع، عدّل القيم التالية في ملف `src/config/appConfig.ts`:

- `apkDownloadUrl`: رابط ملف APK المباشر (مثلاً من GitHub Releases).
- `downloaderCode`: كود تطبيق Downloader لأجهزة Android TV و Fire TV.
- `shortDownloadUrl`: رابط موقعك على GitHub Pages.
- `version` و `fileSize` و `releaseDate`: تفاصيل الإصدار الحالي.

## النشر المجاني على GitHub Pages

1. ارفع المشروع إلى مستودع جديد على GitHub.
2. افتح إعدادات المستودع: **Settings → Pages**.
3. تحت **Build and deployment** اختر المصدر: **GitHub Actions**.
4. سيتم بناء الموقع ونشره تلقائياً عبر ملف `.github/workflows/deploy.yml` على رابط مجاني بالشكل `https://USERNAME.github.io/REPO_NAME/`.
