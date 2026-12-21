export type SourceCategory = 'all' | 'movies' | 'series' | 'anime';

export interface StreamingSource {
  id: number;
  name: string;
  category: Exclude<SourceCategory, 'all'>;
  categoryLabel: string;
  language: string;
  maxQuality: '4K' | '1080p' | '720p';
  specialty: string;
}

export interface ShowcaseCategoryItem {
  id: Exclude<SourceCategory, 'all'>;
  label: string;
  title: string;
  description: string;
  sourceCount: number;
  highlights: string[];
  details: string[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SHOWCASE_CATEGORIES: ShowcaseCategoryItem[] = [
  {
    id: 'movies',
    label: 'الأفلام',
    title: 'سينما عالمية وعربية بجودة أصلية',
    description:
      'استعرض أحدث إصدارات شباك التذاكر والأفلام الكلاسيكية والمستقلة من خلال 24 مصدراً مخصصاً للأفلام مع خيارات ترجمة متعددة وتبديل فوري بين الخوادم.',
    sourceCount: 24,
    highlights: [
      'أفلام أجنبية، عربية، آسيوية، وهندية',
      'دعم الجودات المتعددة من 720p حتى 4K HDR',
      'تبديل سلس للترجمة العربية وتخصيص حجم الخط',
    ],
    details: ['24 مصدراً', 'ترجمة متعددة', 'حتى 4K'],
  },
  {
    id: 'series',
    label: 'المسلسلات',
    title: 'مواسم كاملة وحلقات محدثة باستمرار',
    description:
      'تابع المسلسلات العالمية والعربية والتركية والكورية دون انقطاع عبر 22 مصدراً سريعاً مع حفظ تلقائي لآخر دقيقة توقفت عندها.',
    sourceCount: 22,
    highlights: [
      'تنظيم واضح للمواسم والحلقات في شاشة واحدة',
      'استئناف تلقائي للمشاهدة وتشغيل الحلقة التالية',
      'تصنيفات ذكية للدراما والخيال العلمي والجريمة والكوميديا',
    ],
    details: ['22 مصدراً', 'حفظ التقدم', '1080p / 4K'],
  },
  {
    id: 'anime',
    label: 'الأنمي',
    title: 'أعمال الأنمي الموسمية والكلاسيكية',
    description:
      'مكتبة واسعة لعشاق الأنمي تجمع بين الحلقات الأسبوعية المترجمة والأعمال المدبلجة وأفلام الأنمي السينمائية عبر 19 مصدراً متخصصاً.',
    sourceCount: 19,
    highlights: [
      'حلقات الأنمي الموسمية فور توفرها',
      'خيارات مترجمة للعربية ومدبلجة بالكامل',
      'أقسام مرتبة حسب التصنيف وسنة الإصدار والتقييم',
    ],
    details: ['19 مصدراً', 'مترجم ومدبلج', 'تحديث مستمر'],
  },
];

// 24 Movies + 22 Series + 19 Anime = 65 exact sources
const MOVIE_SOURCES: Omit<StreamingSource, 'id' | 'category' | 'categoryLabel'>[] = [
  { name: 'CineVault AR', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'إصدارات سينمائية حديثة' },
  { name: 'ReelMaster HD', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'أفلام هوليوود والأكشن' },
  { name: 'Aflam Direct', language: 'عربي أصلي', maxQuality: '1080p', specialty: 'أفلام عربية وكلاسيكية' },
  { name: 'FrameBox 4K', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'أفلام خيال علمي ومغامرة' },
  { name: 'KinoStream', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'أفلام أوروبية ومستقلة' },
  { name: 'Lumen Cinema', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'عرض عالي الدقة HDR' },
  { name: 'VistaMovie', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'دراما وإثارة عالمية' },
  { name: 'OrbitFilm', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'أفلام عائلية ورسوم' },
  { name: 'Atlas BoxOffice', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'أحدث عروض العام' },
  { name: 'NoirVault', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'غموض وجريمة ونوار' },
  { name: 'PrismFlix', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'خوادم سريعة منخفضة الضغط' },
  { name: 'BollyCore AR', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'سينما هندية وآسيوية' },
  { name: 'SilverScreen X', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'مكتبة الكلاسيكيات' },
  { name: 'Arcadia Movies', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'رعب وتشويق وإثارة' },
  { name: 'HorizonReel', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'وثائقيات سينمائية' },
  { name: 'PulseCinema', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'تبديل فوري للجودة' },
  { name: 'DeltaFilm AR', language: 'عربي أصلي', maxQuality: '1080p', specialty: 'أحدث الأفلام العربية' },
  { name: 'VortexStream', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'ملفات صوت محيطي' },
  { name: 'EchoPictures', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'أفلام كوميديا وعائلة' },
  { name: 'Meridian HD', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'سرعة عالية للإنترنت المتوسط' },
  { name: 'CrownCinema', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'مجموعات وسلاسل أفلام' },
  { name: 'SaharaFlix', language: 'عربي أصلي', maxQuality: '720p', specialty: 'خوادم خفيفة للهواتف' },
  { name: 'PrimeFrame', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'أفلام آسيوية وكورية' },
  { name: 'ZenithFilm', language: 'ترجمة عربية', maxQuality: '720p', specialty: 'استهلاك بيانات منخفض' },
];

const SERIES_SOURCES: Omit<StreamingSource, 'id' | 'category' | 'categoryLabel'>[] = [
  { name: 'ShowGrid AR', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'مسلسلات عالمية رائجة' },
  { name: 'DramaLine', language: 'عربي أصلي', maxQuality: '1080p', specialty: 'دراما عربية وموسمية' },
  { name: 'Bosphor TV', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'مسلسلات تركية كاملة' },
  { name: 'SeoulPlay', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'دراما كورية وآسيوية' },
  { name: 'EpisodeHub', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'مواسم كاملة مرتبة' },
  { name: 'SeriesCore', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'تشغيل متواصل للحلقات' },
  { name: 'PrimeEpisodic', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'أعمال أصلية عالية الدقة' },
  { name: 'NightShow AR', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'جريمة وتحقيق وتشويق' },
  { name: 'ArabianDrama', language: 'عربي أصلي', maxQuality: '1080p', specialty: 'أعمال خليجية ومصرية وشامية' },
  { name: 'NextEp Stream', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'تحديث الحلقات فور صدورها' },
  { name: 'MetroSeries', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'كوميديا وسيت كوم' },
  { name: 'TitanTV', language: 'ترجمة عربية', maxQuality: '4K', specialty: 'خيال علمي وفانتازيا' },
  { name: 'AnatoliaPlay', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'تاريخي وأكشن تركي' },
  { name: 'KWave Box', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'مسلسلات كورية حديثة' },
  { name: 'VelvetDrama', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'مسلسلات أوروبية وبريطانية' },
  { name: 'BeaconTV', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'وثائقيات وسلاسل معرفية' },
  { name: 'SignalSeries', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'مصادر احتياطية مستقرة' },
  { name: 'MosaicShow', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'مسلسلات لاتينية وإسبانية' },
  { name: 'CedarDrama', language: 'عربي أصلي', maxQuality: '720p', specialty: 'بث خفيف للأجهزة الضعيفة' },
  { name: 'ChapterOne', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'مسلسلات قصيرة ومحدودة' },
  { name: 'OrbitShows', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'برامج ومسابقات ترفيهية' },
  { name: 'StreamLine TV', language: 'ترجمة عربية', maxQuality: '720p', specialty: 'توفير استهلاك الباقة' },
];

const ANIME_SOURCES: Omit<StreamingSource, 'id' | 'category' | 'categoryLabel'>[] = [
  { name: 'KumoAnime AR', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'حلقات موسمية أسبوعية' },
  { name: 'SoraSub', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'ترجمة احترافية دقيقة' },
  { name: 'SakuraDub', language: 'مدبلج عربي', maxQuality: '1080p', specialty: 'أنمي كلاسيكي وحديث مدبلج' },
  { name: 'ShinobiStream', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'أكشن وشونين طويل' },
  { name: 'AnimeVault HD', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'أفلام أنمي سينمائية' },
  { name: 'AkiraNode', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'خيال علمي وميكا' },
  { name: 'HikariPlay', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'سلاسل شريحة من الحياة' },
  { name: 'KazeBox', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'مغامرة وفانتازيا' },
  { name: 'ToriiMedia', language: 'متعدد اللغات', maxQuality: '1080p', specialty: 'أوفا وحلقات خاصة' },
  { name: 'NekoFlix AR', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'أعمال عائلية ورياضية' },
  { name: 'ShogunHD', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'تاريخي وساموراي' },
  { name: 'TsukiStream', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'غموض وإثارة نفسية' },
  { name: 'AoiFrame', language: 'متعدد اللغات', maxQuality: '4K', specialty: 'نسخ بلوراي عالية الدقة' },
  { name: 'ZenAnime', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'خوادم سريعة دون تقطيع' },
  { name: 'MiraiSub', language: 'ترجمة عربية', maxQuality: '720p', specialty: 'جودة اقتصادية للهاتف' },
  { name: 'RyuPlay', language: 'مترجم ومدبلج', maxQuality: '1080p', specialty: 'كلاسيكيات الأنمي المحبوبة' },
  { name: 'KiriLine', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'أعمال الاستوديوهات الكبرى' },
  { name: 'HanabiTV', language: 'ترجمة عربية', maxQuality: '1080p', specialty: 'موسيقى ورومانسية' },
  { name: 'OtakuLite', language: 'ترجمة عربية', maxQuality: '720p', specialty: 'مشاهدة سلسة على الإنترنت البطيء' },
];

export const ALL_SOURCES: StreamingSource[] = [
  ...MOVIE_SOURCES.map((source, index) => ({
    ...source,
    id: index + 1,
    category: 'movies' as const,
    categoryLabel: 'أفلام',
  })),
  ...SERIES_SOURCES.map((source, index) => ({
    ...source,
    id: MOVIE_SOURCES.length + index + 1,
    category: 'series' as const,
    categoryLabel: 'مسلسلات',
  })),
  ...ANIME_SOURCES.map((source, index) => ({
    ...source,
    id: MOVIE_SOURCES.length + SERIES_SOURCES.length + index + 1,
    category: 'anime' as const,
    categoryLabel: 'أنمي',
  })),
];

export const SOURCE_COUNTS = {
  all: ALL_SOURCES.length,
  movies: MOVIE_SOURCES.length,
  series: SERIES_SOURCES.length,
  anime: ANIME_SOURCES.length,
} as const;

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'free',
    question: 'هل تطبيق ZYD TV مجاني بالكامل؟',
    answer:
      'نعم، التطبيق مجاني بالكامل دون اشتراكات شهرية أو رسوم خفية أو تسجيل حساب إجباري. يمكنك تثبيته والبدء بالمشاهدة مباشرة.',
  },
  {
    id: 'ads',
    question: 'هل يحتوي التطبيق على إعلانات أو نوافذ منبثقة؟',
    answer:
      'لا، صُمم ZYD TV لتوفير تجربة مشاهدة نظيفة وخالية تماماً من الإعلانات المزعجة أو النوافذ المنبثقة أثناء التصفح أو تشغيل الفيديو.',
  },
  {
    id: 'sources',
    question: 'ما فائدة وجود 65 مصدراً داخل التطبيق؟',
    answer:
      'وجود 65 مصدراً موزعاً بين الأفلام والمسلسلات والأنمي يمنحك خيارات متعددة لنفس العمل. إذا كان أحد الخوادم بطيئاً أو مزدحماً، يمكنك التبديل إلى مصدر آخر أو جودة أخرى فوراً.',
  },
  {
    id: 'tv',
    question: 'كيف أثبّت التطبيق على التلفاز الذكي أو Fire TV؟',
    answer:
      'افتح تطبيق Downloader على جهاز Android TV أو Fire TV، ثم أدخل كود التحميل الموجود في قسم التثبيت أعلاه ليبدأ تنزيل ملف APK وتثبيته مباشرة.',
  },
  {
    id: 'updates',
    question: 'كيف أحصل على التحديثات الجديدة؟',
    answer:
      'سيتم نشر كل إصدار جديد على هذه الصفحة الرسمية مباشرة. يمكنك أيضاً تفعيل إشعارات التحديث داخل التطبيق أو متابعة القناة الرسمية لتحميل أحدث نسخة.',
  },
];
