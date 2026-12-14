import { useCallback, useRef, useState } from 'react';
import type { ProjectItem, ProjectsContent } from '@/types';
import { SectionContainer } from '@/components/common/SectionContainer';
import { ProjectCard } from '@/components/projects/ProjectCard';
import { ProjectDetailModal } from '@/components/projects/ProjectDetailModal';

interface ProjectsSectionProps {
  content: ProjectsContent;
}

/**
 * Dedicated Projects Showcase section presenting featured builds
 * in an alternating editorial layout modeled after Brittany Chiang's portfolio.
 */
export function ProjectsSection({ content }: ProjectsSectionProps) {
  const [selectedProject, setSelectedProject] = useState<{
    item: ProjectItem;
    index: number;
  } | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const featuredProjects = content.projects.filter((project) => project.featured);

  const handleOpenDetails = useCallback(
    (project: ProjectItem, trigger: HTMLButtonElement) => {
      const idx = featuredProjects.findIndex((item) => item.id === project.id);
      lastTriggerRef.current = trigger;
      setSelectedProject({ item: project, index: idx >= 0 ? idx : 0 });
    },
    [featuredProjects]
  );

  const handleCloseDetails = useCallback(() => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <SectionContainer
      id="work"
      title={content.heading}
      className="ambient-projects"
    >
      <div className="space-y-8">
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

        <ol className="space-y-6">
          {featuredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectProject={handleOpenDetails}
            />
          ))}
        </ol>
      </div>

      <ProjectDetailModal
        project={selectedProject?.item ?? null}
        projectIndex={selectedProject?.index ?? 0}
        onClose={handleCloseDetails}
      />
    </SectionContainer>
  );
}
