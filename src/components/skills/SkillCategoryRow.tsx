import type { SkillCategoryMeta, SkillItem } from '@/types';
import { SkillBadge } from '@/components/skills/SkillBadge';

interface SkillCategoryRowProps {
  category: SkillCategoryMeta;
  skills: readonly SkillItem[];
}

/**
 * Clean white category card grouping verified capabilities with balanced spacing.
 */
export function SkillCategoryRow({ category, skills }: SkillCategoryRowProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5 shadow-[0_4px_20px_-12px_rgba(11,23,48,0.06)] transition-colors duration-200 hover:border-brand/25 sm:grid sm:grid-cols-8 sm:items-start sm:gap-6">
      <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink sm:col-span-3 sm:mb-0 sm:pt-1.5">
        {category.label}
      </h3>

      <ul
        aria-label={`${category.label} skills`}
        className="flex flex-wrap gap-2 sm:col-span-5"
      >
        {skills.map((skill) => (
          <SkillBadge key={skill.name} skill={skill} />
        ))}
      </ul>
    </div>
  );
}
