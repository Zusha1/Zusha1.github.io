import { useState } from 'react';
import { ACHIEVEMENTS, PROFILE, type AchievementCategory } from '@/data/profile';
import {
  formatCodeforcesSummary,
  getCodeforcesTier,
  type CodeforcesProfile,
} from '@/utils/codeforces';

interface AchievementsSectionProps {
  cfProfile: CodeforcesProfile | null;
}

const FILTER_OPTIONS: { id: AchievementCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'award', label: 'Giải thưởng' },
  { id: 'competitive', label: 'Codeforces' },
];

export function AchievementsSection({ cfProfile }: AchievementsSectionProps) {
  const [filter, setFilter] = useState<AchievementCategory>('all');

  const visibleItems =
    filter === 'all'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === filter);

  const cfRating = cfProfile ? cfProfile.rating : PROFILE.fallbackRating;
  const cfTier = getCodeforcesTier(cfRating);
  const cfSummary = cfProfile
    ? `${cfProfile.rank} · ${formatCodeforcesSummary(cfProfile)}`
    : `Rating ${PROFILE.fallbackRating}+`;

  return (
    <section
      id="achievements"
      className="py-16 sm:py-20 scroll-mt-16 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            01. Thành tích &amp; Học vấn
          </h2>
          <p className="max-w-[58ch] text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Hành trình rèn luyện tư duy thuật toán, thi đấu lập trình và trau dồi nền tảng khoa học máy tính.
          </p>
        </div>

        {/* Interactive segmented filter control */}
        <div
          role="group"
          aria-label="Lọc thành tích theo nhóm"
          className="inline-flex items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#111114] self-start md:self-auto"
        >
          {FILTER_OPTIONS.map((opt) => {
            const active = filter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(opt.id)}
                className={`px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Architectural Editorial Ledger Rows */}
      <div data-testid="achievements-list" className="divide-y divide-zinc-200 dark:divide-zinc-800/80 border-t border-b border-zinc-200 dark:border-zinc-800/80">
        {visibleItems.map((item) => (
          <article
            key={item.id}
            data-testid={`achievement-item-${item.id}`}
            className="py-7 sm:py-8 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start"
          >
            {/* Left Meta Column */}
            <div className="md:col-span-3 space-y-1">
              <p className="font-mono text-sm font-medium tabular-nums text-zinc-900 dark:text-zinc-100">
                {item.period}
              </p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">
                {item.categoryLabel}
                {item.isLatest ? ' · Mới nhất' : ''}
              </p>
            </div>

            {/* Right Content Column */}
            <div className="md:col-span-9 space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg sm:text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                  {item.title}
                </h3>
                {item.isCodeforces && (
                  <span
                    data-testid="cf-achievement-rating"
                    className={`font-mono text-xs sm:text-sm font-medium tabular-nums ${cfTier.textClass}`}
                  >
                    {cfSummary}
                  </span>
                )}
              </div>

              <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
                {item.organization}
              </p>

              <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-[65ch]">
                {item.summary}
              </p>

              {item.highlights && item.highlights.length > 0 && (
                <ul className="pt-1 space-y-1.5 text-sm text-zinc-600 dark:text-zinc-400 list-disc pl-5 max-w-[65ch]">
                  {item.highlights.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
