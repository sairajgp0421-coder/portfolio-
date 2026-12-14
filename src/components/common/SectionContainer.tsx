import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import type { SectionId } from '@/types';
import { cn } from '@/utils/cn';

interface SectionContainerProps {
  id: SectionId;
  title: string;
  children: ReactNode;
  className?: string;
}

/**
 * Reusable portfolio section wrapper featuring accessible landmark semantics,
 * a sticky mobile heading bar, and subtle viewport reveal motion.
 */
export function SectionContainer({
  id,
  title,
  children,
  className,
}: SectionContainerProps) {
  const prefersReducedMotion = useReducedMotion();
  const headingId = `${id}-heading`;

  return (
    <motion.section
      id={id}
      aria-labelledby={headingId}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-16 scroll-mt-20 md:mb-24 lg:mb-32 lg:scroll-mt-24',
        className
      )}
    >
      <div className="sticky top-14 z-20 -mx-5 mb-4 border-b border-border bg-canvas/90 px-5 py-3.5 backdrop-blur-md sm:-mx-8 sm:px-8 md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:border-b-0 lg:px-0 lg:py-0 lg:opacity-0">
        <h2
          id={headingId}
          className="inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-ink"
        >
          <span
            aria-hidden="true"
            className="h-3.5 w-0.5 rounded-full bg-gradient-to-b from-brand to-sky"
          />
          <span>{title}</span>
        </h2>
      </div>
      {children}
    </motion.section>
  );
}
