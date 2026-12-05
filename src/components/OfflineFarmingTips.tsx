import React, {useMemo, useState} from 'react';
import {BookOpen, Search, WifiOff} from 'lucide-react';
import {OFFLINE_FARMING_TIPS} from '../data/offlineTips';
import {TranslationBundle} from '../data/translations';
import {Language} from '../types/agriculture';

interface OfflineFarmingTipsProps {
  language: Language;
  t: TranslationBundle['tips'];
}

type SeasonFilter = 'all' | 'kharif' | 'rabi' | 'vegetables' | 'soil';

export const OfflineFarmingTips: React.FC<OfflineFarmingTipsProps> = ({language, t}) => {
  const [filter, setFilter] = useState<SeasonFilter>('all');
  const [query, setQuery] = useState('');

  const filteredTips = useMemo(() => {
    const q = query.trim().toLowerCase();
    return OFFLINE_FARMING_TIPS.filter((tip) => {
      if (filter !== 'all' && tip.season !== filter) return false;
      if (!q) return true;
      const haystack = [
        tip.cropTag[language],
        tip.title[language],
        tip.summary[language],
        ...tip.actionChecklist[language],
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [filter, query, language]);

  const filterKeys: SeasonFilter[] = ['all', 'kharif', 'rabi', 'vegetables', 'soil'];

  return (
    <div className="space-y-6">
      {/* Toolbar: Search + Season Segmented Tabs */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-1 rounded-xl border border-[#DCE7DE] bg-[#F1F6F2] p-1">
          {filterKeys.map((key) => {
            const active = filter === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white text-[#15803D] shadow-sm'
                    : 'text-[#435A4B] hover:text-[#111C15]'
                }`}
              >
                {t.filters[key]}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5E7666]" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[#D4E1D7] bg-white pl-10 pr-4 text-sm text-[#111C15] placeholder:text-[#6B8172] focus:border-[#15803D] focus:outline-none"
          />
        </div>
      </div>

      {/* Tips Grid */}
      {filteredTips.length === 0 ? (
        <div className="rounded-2xl border border-[#DCE7DE] bg-white p-8 text-center">
          <BookOpen className="mx-auto mb-3 h-8 w-8 text-[#5E7666]" />
          <p className="text-sm font-medium text-[#395042]">{t.emptySearch}</p>
        </div>
      ) : (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTips.map((tip, index) => (
            <article
              key={tip.id}
              className="flex flex-col justify-between rounded-2xl border border-[#DCE7DE] bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs font-medium text-[#4A6052]">
                  <span>{tip.cropTag[language]}</span>
                  <span className="inline-flex items-center gap-1 text-[#15803D]">
                    <WifiOff className="h-3.5 w-3.5" />
                    <span>{t.offlineBadge}</span>
                  </span>
                </div>

                <h3 className="mt-2.5 text-lg font-semibold leading-snug text-[#111C15]">
                  <span className="font-mono-tabular mr-1.5 text-sm text-[#15803D]">
                    {String(index + 1).padStart(2, '0')}.
                  </span>
                  {tip.title[language]}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[#3E5546]">
                  {tip.summary[language]}
                </p>
              </div>

              <div className="mt-4 border-t border-[#E8F0EA] pt-3.5">
                <p className="mb-2 text-xs font-semibold text-[#166534]">
                  {t.actionStepsLabel}
                </p>
                <ul className="space-y-1.5 text-sm leading-relaxed text-[#253B2D]">
                  {tip.actionChecklist[language].map((item, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#15803D]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
