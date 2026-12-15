import { useState, type MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowLeft, ExternalLink, FileText, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react';

interface ResumePageProps {
  onBackToPortfolio: () => void;
}

export const RESUME_PDF_URL = '/Sairaj_Prajapati_Resume.pdf';

const ZOOM_LEVELS = [75, 90, 100, 115, 130, 150] as const;
const DEFAULT_ZOOM = 100;

/**
 * Dedicated view-only Resume Viewer page (/resume) displaying Sairaj Prajapati's
 * verified PDF resume inline in an accessible white document surface.
 */
export function ResumePage({ onBackToPortfolio }: ResumePageProps) {
  const [zoom, setZoom] = useState<number>(DEFAULT_ZOOM);
  const prefersReducedMotion = useReducedMotion();

  const currentZoomIndex = ZOOM_LEVELS.indexOf(
    zoom as (typeof ZOOM_LEVELS)[number]
  );

  const handleZoomOut = () => {
    const prevZoom = ZOOM_LEVELS[currentZoomIndex - 1];
    if (prevZoom !== undefined) {
      setZoom(prevZoom);
    }
  };

  const handleZoomIn = () => {
    const nextZoom = ZOOM_LEVELS[currentZoomIndex + 1];
    if (nextZoom !== undefined) {
      setZoom(nextZoom);
    }
  };

  const handleResetZoom = () => {
    setZoom(DEFAULT_ZOOM);
  };

  const handleBackClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    onBackToPortfolio();
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-clip bg-canvas text-ink-muted">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(60% 45% at 50% 0%, rgba(234, 242, 255, 0.9) 0%, rgba(56, 189, 248, 0.06) 45%, transparent 78%)',
        }}
      />

      <header className="sticky top-0 z-30 border-b border-border bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2.5 px-4 py-3 sm:gap-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <a
              href="/portfolio"
              onClick={handleBackClick}
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-3.5 py-2 text-xs font-semibold tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
            >
              <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Back to Portfolio</span>
            </a>

            <div className="hidden items-center gap-2 md:flex">
              <FileText className="h-4 w-4 text-brand" aria-hidden="true" />
              <span className="font-display text-sm font-semibold text-ink">
                Sairaj Prajapati — Resume
              </span>
            </div>
          </div>

          <div className="flex w-full flex-wrap items-center justify-between gap-2 sm:w-auto sm:justify-end sm:gap-3">
            <div
              role="group"
              aria-label="Resume zoom controls"
              className="inline-flex items-center rounded-xl border border-border bg-canvas p-1"
            >
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={currentZoomIndex <= 0}
                aria-label="Zoom out resume"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-ink transition-colors hover:bg-blue-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomOut className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                aria-live="polite"
                className="min-w-[3rem] text-center font-mono text-xs font-medium text-ink"
              >
                {zoom}%
              </span>

              <button
                type="button"
                onClick={handleZoomIn}
                disabled={currentZoomIndex >= ZOOM_LEVELS.length - 1}
                aria-label="Zoom in resume"
                className="inline-flex items-center justify-center rounded-lg p-1.5 text-ink transition-colors hover:bg-blue-soft hover:text-brand disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ZoomIn className="h-4 w-4" aria-hidden="true" />
              </button>

              {zoom !== DEFAULT_ZOOM && (
                <button
                  type="button"
                  onClick={handleResetZoom}
                  aria-label="Reset resume zoom to 100%"
                  className="ml-0.5 inline-flex items-center justify-center rounded-lg p-1.5 text-ink-muted transition-colors hover:bg-blue-soft hover:text-brand"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex basis-full items-center justify-center gap-2 rounded-xl bg-brand px-3.5 py-2 text-center text-xs font-semibold tracking-wide text-white shadow-[0_8px_20px_-8px_rgba(20,125,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:basis-auto sm:text-sm"
            >
              <span>View Sairaj Prajapati Resume PDF</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            </a>
          </div>
        </div>
      </header>

      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-5xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      >
        <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              ONLINE RESUME
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
              Sairaj Prajapati — Resume
            </h1>
          </div>
          <p className="text-xs text-ink-muted sm:text-sm">
            View-only document preview · Full-Stack Web Developer
          </p>
        </div>

        <section
          aria-label="Embedded resume PDF document"
          className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_18px_48px_-24px_rgba(11,23,48,0.12)]"
        >
          <iframe
            key={zoom}
            src={`${RESUME_PDF_URL}#navpanes=0&view=FitH&zoom=${zoom}`}
            title="Sairaj Prajapati — Resume PDF"
            className="block h-[74vh] min-h-[520px] w-full border-0 bg-white sm:h-[82vh] lg:min-h-[860px]"
          />
        </section>

        <p className="mt-4 text-center text-xs text-ink-muted sm:text-sm">
          If your mobile or desktop browser restricts inline PDF scrolling, open{' '}
          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-brand underline underline-offset-4 hover:text-brand-hover"
          >
            View Sairaj Prajapati Resume PDF
          </a>{' '}
          directly in a new tab.
        </p>
      </motion.main>
    </div>
  );
}
