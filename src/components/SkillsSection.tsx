import { useState } from 'react';
import { SKILL_GROUPS, type SkillCategoryId } from '@/data/profile';
import { ScrollReveal } from './ScrollReveal';

const SKILL_TABS: { id: SkillCategoryId; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'algorithms', label: 'Thuật toán' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'tools', label: 'Công cụ' },
  { id: 'lifestyle', label: 'Sở thích' },
];

export function SkillsSection() {
  const [selected, setSelected] = useState<SkillCategoryId>('all');

  const visibleGroups =
    selected === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((group) => group.id === selected);

  return (
    <section
      id="skills"
      className="py-16 sm:py-20 scroll-mt-16 border-b border-zinc-200 dark:border-zinc-800/80"
    >
      <ScrollReveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="space-y-2">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-950 dark:text-zinc-50">
            02. Kỹ năng &amp; Sở thích
          </h2>
          <p className="max-w-[58ch] text-sm sm:text-base text-zinc-600 dark:text-zinc-400">
            Công nghệ, thuật toán và những thói quen tạo nên phong cách làm việc và tư duy lập trình mỗi ngày.
          </p>
        </div>

        {/* Interactive domain tabs */}
        <div
          role="group"
          aria-label="Lọc nhóm kỹ năng"
          className="inline-flex flex-wrap sm:flex-nowrap items-center gap-1 p-1 rounded-lg border border-zinc-200 dark:border-zinc-800 bg-zinc-100/80 dark:bg-[#121318] self-start lg:self-auto shrink-0"
        >
          {SKILL_TABS.map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelected(tab.id)}
                className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-zinc-50 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </ScrollReveal>

      {/* Zero-pill Elevated Architectural Matrix */}
      <div
        data-testid="skills-grid"
        className={`grid grid-cols-1 gap-6 ${
          visibleGroups.length > 1 ? 'md:grid-cols-2' : 'md:grid-cols-1'
        }`}
      >
        {visibleGroups.map((group, idx) => (
          <ScrollReveal key={group.id} delayMs={idx * 65} className="h-full">
            <div
              data-testid={`skill-group-${group.id}`}
              className="h-full rounded-xl border border-zinc-200 dark:border-zinc-800/90 bg-white/95 dark:bg-[#121318]/92 backdrop-blur-sm p-6 sm:p-7 flex flex-col gap-5 shadow-xs dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] transition-colors hover:border-zinc-300 dark:hover:border-zinc-700"
            >
              <div className="space-y-1">
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-lg font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
                    {group.index}. {group.title}
                  </h3>
                  <span className="font-mono text-xs tabular-nums text-zinc-400 dark:text-zinc-500">
                    {group.items.length} mục
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-400">
                  {group.subtitle}
                </p>
              </div>

              <ul className="divide-y divide-zinc-100 dark:divide-zinc-800/80 border-t border-zinc-100 dark:border-zinc-800/80">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-4"
                  >
                    <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
                      {item.name}
                    </span>
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 sm:text-right">
                      {item.detail}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
