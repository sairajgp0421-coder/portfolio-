import type { SkillsContent } from '@/types';
import { SectionContainer } from '@/components/common/SectionContainer';
import { SkillCategoryRow } from '@/components/skills/SkillCategoryRow';

interface SkillsSectionProps {
  content: SkillsContent;
}

/**
 * Dedicated Skills & Technologies section presenting verified tools and technologies
 * grouped by discipline without proficiency bars or generic dashboard cards.
 */
export function SkillsSection({ content }: SkillsSectionProps) {
  const verifiedSkills = content.skills.filter((skill) => skill.verified);

  const groupedCategories = content.categories
    .map((category) => ({
      category,
      items: verifiedSkills.filter((skill) => skill.category === category.id),
    }))
    .filter((group) => group.items.length > 0);

  return (
    <SectionContainer id="capabilities" title={content.heading}>
      <div className="space-y-7">
        <div className="section-heading-rule hidden border-b border-border pb-3 lg:block">
          <p
            aria-hidden="true"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand"
          >
            {content.heading}
          </p>
        </div>

        <p className="max-w-xl text-sm leading-relaxed text-ink-muted md:text-base">
          {content.introNote}
        </p>

        <div className="space-y-4">
          {groupedCategories.map(({ category, items }) => (
            <SkillCategoryRow
              key={category.id}
              category={category}
              skills={items}
            />
          ))}
        </div>
      </div>
    </SectionContainer>
  );
}
