import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { ALL_SOURCES, SOURCE_COUNTS, type SourceCategory } from '../data/catalogData';

const INITIAL_VISIBLE = 12;

const CATEGORY_TABS: { id: SourceCategory; label: string; count: number }[] = [
  { id: 'all', label: 'الكل', count: SOURCE_COUNTS.all },
  { id: 'movies', label: 'أفلام', count: SOURCE_COUNTS.movies },
  { id: 'series', label: 'مسلسلات', count: SOURCE_COUNTS.series },
  { id: 'anime', label: 'أنمي', count: SOURCE_COUNTS.anime },
];

type QualityFilter = 'all' | '4K' | '1080p' | '720p';

const QUALITY_OPTIONS: { id: QualityFilter; label: string }[] = [
  { id: 'all', label: 'كل الجودات' },
  { id: '4K', label: '4K' },
  { id: '1080p', label: '1080p' },
  { id: '720p', label: '720p' },
];

export function SourcesExplorer() {
  const [category, setCategory] = useState<SourceCategory>('all');
  const [quality, setQuality] = useState<QualityFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAll, setShowAll] = useState(false);

  const filteredSources = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_SOURCES.filter((source) => {
      const matchesCategory = category === 'all' || source.category === category;
      const matchesQuality = quality === 'all' || source.maxQuality === quality;
      const matchesSearch =
        !q ||
        source.name.toLowerCase().includes(q) ||
        source.language.includes(q) ||
        source.specialty.includes(q) ||
        source.categoryLabel.includes(q);
      return matchesCategory && matchesQuality && matchesSearch;
    });
  }, [category, quality, searchQuery]);

  const visibleSources = showAll
    ? filteredSources
    : filteredSources.slice(0, INITIAL_VISIBLE);
  const hasMore = filteredSources.length > INITIAL_VISIBLE;

  const handleResetFilters = () => {
    setCategory('all');
    setQuality('all');
    setSearchQuery('');
  };

  return (
    <section
      id="sources"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-amber-400">تنوع خوادم البث</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white">
              دليل المصادر المدمجة ({SOURCE_COUNTS.all} مصدراً)
            </h2>
            <p className="mt-3 text-base leading-relaxed text-neutral-400">
              اختر التصنيف أو ابحث حسب اللغة والتخصص لاستكشاف توزيع المصادر المتاحة داخل
              ZYD TV.
            </p>
          </div>
          <p className="text-sm text-neutral-400 tabular-nums">
            المعروض حالياً:{' '}
            <span className="font-semibold text-white">{filteredSources.length}</span> من{' '}
            {SOURCE_COUNTS.all}
          </p>
        </div>

        {/* Filter bar */}
        <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category segmented tabs */}
          <div
            role="tablist"
            aria-label="تصفية المصادر حسب القسم"
            className="flex w-full items-center gap-1 overflow-x-auto no-scrollbar rounded-xl border border-white/10 bg-[#0B0F17] p-1 sm:w-fit"
          >
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setCategory(tab.id);
                    setShowAll(false);
                  }}
                  className={`min-h-[40px] rounded-lg px-3.5 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                    active
                      ? 'bg-amber-500 text-[#07090E]'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {tab.label} ({tab.count})
                </button>
              );
            })}
          </div>

          {/* Search + Quality selector */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1 sm:w-64">
              <Search
                className="pointer-events-none absolute top-1/2 right-3 h-4 w-4 -translate-y-1/2 text-neutral-500"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث باسم المصدر أو اللغة..."
                aria-label="البحث في المصادر"
                className="h-11 w-full rounded-xl border border-white/10 bg-[#0B0F17] pr-9 pl-3 text-sm text-white placeholder:text-neutral-500 transition-colors focus:border-amber-500/70"
              />
            </div>

            <div className="flex items-center gap-1 overflow-x-auto no-scrollbar rounded-xl border border-white/10 bg-[#0B0F17] p-1">
              {QUALITY_OPTIONS.map((opt) => {
                const active = quality === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => {
                      setQuality(opt.id);
                      setShowAll(false);
                    }}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                      active
                        ? 'bg-white/15 text-white'
                        : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Clean hairline-bordered source list */}
        {visibleSources.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {visibleSources.map((source) => (
              <div
                key={source.id}
                className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#0B0F17] p-4 transition-colors hover:border-white/20"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-num text-xs text-neutral-500">
                        {String(source.id).padStart(2, '0')}
                      </span>
                      <h3
                        dir="ltr"
                        className="truncate font-display text-base font-semibold text-white"
                      >
                        {source.name}
                      </h3>
                    </div>
                    <p className="mt-1.5 text-xs text-neutral-400">
                      {source.specialty}
                    </p>
                  </div>

                  <span className="font-mono-num shrink-0 text-xs font-semibold text-amber-400">
                    {source.maxQuality}
                  </span>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-white/6 pt-2.5 text-xs text-neutral-400">
                  <span>{source.categoryLabel}</span>
                  <span aria-hidden="true" className="text-neutral-600">·</span>
                  <span>{source.language}</span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-white/10 bg-[#0B0F17] px-6 py-12 text-center">
            <p className="text-base font-medium text-white">
              لا توجد مصادر مطابقة لبحثك
            </p>
            <p className="mt-1 text-sm text-neutral-400">
              جرّب تغيير كلمات البحث أو إزالة عامل تصفية الجودة.
            </p>
            <button
              type="button"
              onClick={handleResetFilters}
              className="mt-5 inline-flex min-h-[40px] items-center rounded-lg border border-white/15 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/5"
            >
              إعادة ضبط التصفية
            </button>
          </div>
        )}

        {/* Expand / collapse button */}
        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-[#0B0F17] px-5 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:border-amber-500/50 hover:text-white"
            >
              {showAll ? (
                <>
                  <ChevronUp className="h-4 w-4" aria-hidden="true" />
                  <span>عرض عدد أقل</span>
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" aria-hidden="true" />
                  <span className="tabular-nums">
                    عرض جميع المصادر ({filteredSources.length})
                  </span>
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
