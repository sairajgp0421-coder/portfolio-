import { ArrowUp, ArrowUpRight, FileText } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { RESUME_PDF_URL } from '@/pages/ResumePage';
import { scrollToTop } from '@/utils/scroll';

interface FooterProps {
  ownerName: string;
  githubUrl?: string;
}

/**
 * Minimal developer portfolio footer with dynamic year, GitHub profile link,
 * and smooth back-to-top navigation.
 */
export function Footer({ ownerName, githubUrl }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border pt-8 pb-16 text-sm text-ink-muted sm:pb-0">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <p className="leading-relaxed">
            Designed and built by{' '}
            <span className="font-semibold text-ink">{ownerName}</span>.
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs text-ink-muted">
            <span>&copy; {currentYear} {ownerName}</span>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="View GitHub profile (opens in a new tab)"
                className="group inline-flex items-center gap-1.5 text-ink-muted transition-colors duration-200 hover:text-brand"
              >
                <FiGithub className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume PDF (opens in a new tab)"
              className="group inline-flex items-center gap-1.5 text-ink-muted transition-colors duration-200 hover:text-brand"
            >
              <FileText className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span>Resume (PDF)</span>
              <ArrowUpRight
                className="h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs font-medium text-ink transition-all duration-200 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none"
        >
          <span>Back to top</span>
          <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </footer>
  );
}
