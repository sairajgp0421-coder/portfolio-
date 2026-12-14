import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import type { ProjectItem } from '@/types';
import { cn } from '@/utils/cn';
import { ProjectPreviewFrame } from '@/components/projects/ProjectPreviewFrame';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onSelectProject: (project: ProjectItem, trigger: HTMLButtonElement) => void;
}

/**
 * Featured project card rendered on crisp white surfaces with consistent 16:10
 * media frames, Midnight Blue typography, Electric Blue hover polish, and nullable links.
 */
export function ProjectCard({
  project,
  index,
  onSelectProject,
}: ProjectCardProps) {
  const isAlternating = index % 2 === 1;
  const indexLabel = String(index + 1).padStart(2, '0');
  const primaryHref = project.liveUrl ?? project.githubUrl;

  return (
    <li>
      <article className="group grid gap-5 rounded-2xl border border-border bg-surface p-5 shadow-[0_6px_24px_-14px_rgba(11,23,48,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_18px_38px_-14px_rgba(11,23,48,0.14)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 md:grid-cols-12 md:items-center md:gap-6">
        <div
          className={cn(
            'md:col-span-6',
            isAlternating ? 'md:order-2' : 'md:order-1'
          )}
        >
          {primaryHref ? (
            <a
              href={primaryHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} (opens in a new tab)`}
              className="block rounded-xl focus-visible:outline-offset-4"
            >
              <ProjectPreviewFrame
                title={project.title}
                category={project.category}
                indexLabel={indexLabel}
                image={project.image}
              />
            </a>
          ) : (
            <ProjectPreviewFrame
              title={project.title}
              category={project.category}
              indexLabel={indexLabel}
              image={project.image}
            />
          )}
        </div>

        <div
          className={cn(
            'flex flex-col md:col-span-6',
            isAlternating ? 'md:order-1' : 'md:order-2'
          )}
        >
          <p className="font-mono text-xs font-medium tracking-wide text-brand">
            {project.category}
          </p>

          <div className="mt-1.5 flex flex-wrap items-center gap-2.5">
            <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl">
              {primaryHref ? (
                <a
                  href={primaryHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group/title inline-flex items-baseline gap-1 transition-colors hover:text-brand"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 translate-y-0.5 transition-transform duration-200 group-hover/title:translate-x-0.5 group-hover/title:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ) : (
                <span className="transition-colors duration-200 group-hover:text-brand">
                  {project.title}
                </span>
              )}
            </h3>

            {project.status === 'In Progress' && (
              <span className="inline-flex items-center rounded-full border border-brand/20 bg-blue-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                IN PROGRESS
              </span>
            )}
          </div>

          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
            {project.description}
          </p>

          {project.technologies.length > 0 && (
            <ul
              aria-label={`${project.title} technologies`}
              className="mt-4 flex flex-wrap gap-1.5"
            >
              {project.technologies.map((tech) => (
                <li key={tech}>
                  <span className="inline-flex items-center rounded-full border border-brand/15 bg-blue-soft px-2.5 py-0.5 font-mono text-[11px] font-medium leading-5 text-brand">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-semibold">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} live site (opens in a new tab)`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-3.5 py-2 text-white shadow-[0_6px_16px_-6px_rgba(20,125,255,0.45)] transition-all duration-200 hover:bg-brand-hover"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Live Demo</span>
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${project.title} GitHub repository (opens in a new tab)`}
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-3.5 py-2 text-ink transition-colors duration-200 hover:border-brand/35 hover:bg-blue-soft hover:text-brand"
              >
                <FiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Source</span>
              </a>
            )}

            <button
              type="button"
              onClick={(event) => onSelectProject(project, event.currentTarget)}
              className="group/details inline-flex items-center gap-1 rounded-lg px-2.5 py-2 font-mono text-xs font-medium text-ink-muted transition-colors duration-200 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none"
            >
              <span>Project Details</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-brand transition-transform duration-200 group-hover/details:translate-x-0.5 group-hover/details:-translate-y-0.5"
                aria-hidden="true"
              />
            </button>
          </div>
        </div>
      </article>
    </li>
  );
}
