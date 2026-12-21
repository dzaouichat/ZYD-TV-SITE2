import { useState } from 'react';
import { Check, Clapperboard, Film, Sparkles } from 'lucide-react';
import moviesImg from '../assets/images/showcase_movies_1797869513016.jpg';
import seriesImg from '../assets/images/showcase_series_1797869513216.jpg';
import animeImg from '../assets/images/showcase_anime_1797869513783.jpg';
import { SHOWCASE_CATEGORIES, type SourceCategory } from '../data/catalogData';

const CATEGORY_IMAGES: Record<Exclude<SourceCategory, 'all'>, string> = {
  movies: moviesImg,
  series: seriesImg,
  anime: animeImg,
};

const CATEGORY_FALLBACK_ICON: Record<Exclude<SourceCategory, 'all'>, typeof Film> = {
  movies: Film,
  series: Clapperboard,
  anime: Sparkles,
};

export function LibraryShowcase() {
  const [activeTab, setActiveTab] = useState<Exclude<SourceCategory, 'all'>>('movies');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeItem =
    SHOWCASE_CATEGORIES.find((item) => item.id === activeTab) ?? SHOWCASE_CATEGORIES[0];
  const FallbackIcon = CATEGORY_FALLBACK_ICON[activeItem.id];

  return (
    <section
      id="library"
      className="border-t border-white/5 py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-sm font-medium text-amber-400">مكتبة متجددة كل يوم</p>
            <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.5rem)] font-bold leading-tight text-white">
              أقسام مرتبة للأفلام والمسلسلات والأنمي
            </h2>
          </div>

          {/* Functional segmented filter tabs */}
          <div
            role="tablist"
            aria-label="أقسام المكتبة"
            className="inline-flex w-fit items-center gap-1 rounded-xl border border-white/10 bg-[#0B0F17] p-1"
          >
            {SHOWCASE_CATEGORIES.map((item) => {
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(item.id)}
                  className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isSelected
                      ? 'bg-amber-500 text-[#07090E]'
                      : 'text-neutral-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* 16:9 showcase artwork */}
          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[240px] overflow-hidden rounded-2xl border border-white/10 bg-[#0B0F17] sm:min-h-[340px]">
              {!failedImages[activeItem.id] ? (
                <img
                  key={activeItem.id}
                  src={CATEGORY_IMAGES[activeItem.id]}
                  alt={`قسم ${activeItem.label} في تطبيق ZYD TV`}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedImages((prev) => ({ ...prev, [activeItem.id]: true }))
                  }
                  className="h-full w-full object-cover transition-opacity duration-300"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#141A26] to-[#080B12] p-8">
                  <FallbackIcon className="mb-3 h-12 w-12 text-amber-500/80" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">
                    {activeItem.label}
                  </p>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#07090E]/85 via-[#07090E]/15 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex flex-wrap items-center gap-x-3 gap-y-1 p-5 text-xs text-neutral-200 sm:p-6 sm:text-sm">
                {activeItem.details.map((detail, idx) => (
                  <span key={detail} className="inline-flex items-center gap-3">
                    {idx > 0 && (
                      <span aria-hidden="true" className="text-neutral-500">
                        ·
                      </span>
                    )}
                    <span>{detail}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Content details column */}
          <div className="flex flex-col justify-center rounded-2xl border border-white/10 bg-[#0B0F17] p-6 sm:p-8 lg:col-span-5">
            <p className="font-mono-num text-sm font-medium text-amber-400">
              {activeItem.sourceCount} مصدراً مخصصاً
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-white">
              {activeItem.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
              {activeItem.description}
            </p>

            <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
              {activeItem.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-neutral-200"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-amber-400"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a
              href="#sources"
              className="mt-7 inline-flex w-fit items-center gap-2 text-sm font-semibold text-amber-400 transition-colors hover:text-amber-300"
            >
              استعراض مصادر {activeItem.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
