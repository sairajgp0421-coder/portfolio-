import { useState } from 'react';
import { Monitor } from 'lucide-react';
import type { ProjectImage } from '@/types';
import { cn } from '@/utils/cn';

interface ProjectPreviewFrameProps {
  title: string;
  category: string;
  indexLabel: string;
  image: ProjectImage | null;
  className?: string;
}

/**
 * Reusable 16:10 project preview container that renders verified project imagery
 * with a clean light-theme fallback frame when screenshots are not yet available.
 */
export function ProjectPreviewFrame({
  title,
  category,
  indexLabel,
  image,
  className,
}: ProjectPreviewFrameProps) {
  const [hasError, setHasError] = useState(false);
  const showImage = image !== null && !hasError;

  return (
    <div
      className={cn(
        'relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-border bg-surface-muted transition-all duration-300 group-hover:border-brand/35 motion-reduce:transition-none',
        className
      )}
    >
      {showImage ? (
        <>
          <img
            src={image.src}
            alt={image.alt}
            loading="lazy"
            decoding="async"
            onError={() => setHasError(true)}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-ink/5 transition-opacity duration-300 group-hover:opacity-0"
          />
        </>
      ) : (
        <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_80%_18%,rgba(234,242,255,0.95),transparent_62%)] p-4 sm:p-5">
          <div className="flex items-center justify-between border-b border-border pb-2.5">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="h-2 w-2 rounded-full bg-slate-muted/60" />
              <span className="h-2 w-2 rounded-full bg-slate-muted/45" />
              <span className="h-2 w-2 rounded-full bg-slate-muted/30" />
            </div>
            <span className="font-mono text-[11px] font-semibold text-brand">
              {indexLabel}
            </span>
          </div>

          <div className="my-auto flex flex-col items-start gap-1.5 py-2">
            <div className="inline-flex items-center gap-1.5 text-xs text-ink-muted">
              <Monitor className="h-3.5 w-3.5 text-brand" aria-hidden="true" />
              <span className="font-mono uppercase tracking-wider">
                {category}
              </span>
            </div>
            <p className="font-display text-lg font-bold tracking-tight text-ink">
              {title}
            </p>
          </div>

          <div className="flex items-center justify-between border-t border-border pt-2.5 font-mono text-[11px] text-ink-muted">
            <span>Preview asset</span>
            <span className="font-medium text-brand">Screenshot pending</span>
          </div>
        </div>
      )}
    </div>
  );
}
