import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ExternalLink, X } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import type { ProjectItem } from '@/types';
import { ProjectPreviewFrame } from '@/components/projects/ProjectPreviewFrame';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  projectIndex: number;
  onClose: () => void;
}

/**
 * Accessible project detail modal displaying verified metadata, preview frame,
 * technologies, status, and nullable repository/live deployment links,
 * with Escape handling and Tab focus containment.
 */
export function ProjectDetailModal({
  project,
  projectIndex,
  onClose,
}: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) {
      return;
    }

    closeButtonRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const indexLabel = String(projectIndex + 1).padStart(2, '0');

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/45 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            ref={dialogRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-border bg-surface p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-brand">
                  {indexLabel} · {project.category}
                </p>
                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold tracking-tight text-ink"
                >
                  {project.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close project details"
                onClick={onClose}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-border bg-canvas p-2 text-ink-muted transition-all duration-200 hover:border-brand/40 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6 space-y-6">
              <ProjectPreviewFrame
                title={project.title}
                category={project.category}
                indexLabel={indexLabel}
                image={project.image}
              />

              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-medium uppercase tracking-wider text-ink-muted">
                    Overview
                  </span>
                  <span className="rounded-full border border-border bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                    {project.status}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {project.description}
                </p>
              </div>

              {project.technologies.length > 0 && (
                <div>
                  <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink-muted">
                    Technologies
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <li key={tech}>
                        <span className="inline-flex items-center rounded-full border border-brand/15 bg-blue-soft px-3 py-1 font-mono text-xs font-medium text-brand">
                          {tech}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-wrap items-center gap-4 border-t border-border pt-4 text-sm">
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-border bg-canvas px-4 py-2 font-semibold text-ink transition-colors hover:border-brand/35 hover:bg-blue-soft hover:text-brand"
                  >
                    <FiGithub className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub Repository</span>
                  </a>
                ) : (
                  <span className="font-mono text-xs text-ink-muted">
                    Repository link not published yet
                  </span>
                )}

                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    <span>Live Deployment</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
