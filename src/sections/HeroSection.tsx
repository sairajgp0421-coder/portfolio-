import type { MouseEvent } from 'react';
import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { ArrowRight, ArrowUpRight, FileText, MapPin } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import type { HeroContent } from '@/types';
import { ABOUT_PROFILE } from '@/data/profile';
import { RESUME_PDF_URL } from '@/pages/ResumePage';
import { scrollToSection } from '@/utils/scroll';

interface HeroSectionProps {
  content: HeroContent;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

/**
 * Primary hero and introduction section rendered inside the main content area
 * with clean light-theme typography, profile photo, dual CTAs, and quick links.
 */
export function HeroSection({ content }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleSectionJump = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <section
      id="introduction"
      aria-labelledby="introduction-heading"
      className="ambient-hero mb-16 scroll-mt-20 md:mb-24 lg:mb-28 lg:scroll-mt-24"
    >
      <motion.div
        variants={prefersReducedMotion ? undefined : containerVariants}
        initial={prefersReducedMotion ? false : 'hidden'}
        animate="visible"
        className="space-y-6 rounded-2xl border border-border bg-surface p-6 shadow-[0_12px_36px_-20px_rgba(11,23,48,0.1)] sm:p-8"
      >
        <motion.div
          variants={prefersReducedMotion ? undefined : itemVariants}
          className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
        >
          <div className="min-w-0">
            <span className="inline-flex items-center rounded-full border border-brand/15 bg-blue-soft px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-brand">
              {content.label}
            </span>

            <h2
              id="introduction-heading"
              className="mt-3.5 font-display text-2xl font-bold leading-snug tracking-tight text-ink sm:text-3xl"
            >
              {content.heading}
            </h2>

            <p className="mt-1 font-display text-lg font-semibold leading-snug tracking-tight text-brand sm:text-xl">
              {content.role}
            </p>
          </div>

          <div className="group relative isolate h-28 w-28 shrink-0 sm:h-32 sm:w-32">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 -z-10 rounded-2xl opacity-85 blur-xl transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
              style={{
                background:
                  'radial-gradient(circle at 50% 45%, rgba(20, 125, 255, 0.22) 0%, rgba(56, 189, 248, 0.14) 50%, transparent 76%)',
              }}
            />
            <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-white bg-surface-muted ring-1 ring-border shadow-[0_14px_30px_-12px_rgba(11,23,48,0.18)] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
              <img
                src={content.photo.src}
                alt={content.photo.alt}
                width={128}
                height={128}
                loading="eager"
                decoding="async"
                fetchPriority="high"
                className="h-full w-full object-cover object-[50%_14%]"
              />
            </div>
          </div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : itemVariants}
          className="max-w-xl space-y-3.5 text-base leading-relaxed text-ink-muted"
        >
          <p>
            I&apos;m an{' '}
            <span className="font-semibold text-ink">
              Information Technology student
            </span>{' '}
            passionate about building{' '}
            <span className="font-semibold text-brand">
              modern web applications
            </span>
            , designing{' '}
            <span className="font-semibold text-ink">
              intuitive digital experiences
            </span>{' '}
            and solving real-world problems through technology.
          </p>

          <p>
            My interests include{' '}
            <span className="font-semibold text-ink">
              frontend development
            </span>
            ,{' '}
            <span className="font-semibold text-ink">
              backend engineering
            </span>
            , <span className="font-semibold text-brand">UI design</span> and
            digital solutions that combine functionality with thoughtful user
            experiences.
          </p>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : itemVariants}
          className="flex flex-wrap items-center gap-3 pt-1"
        >
          <a
            href="#work"
            onClick={(e) => handleSectionJump(e, 'work')}
            className="group inline-flex items-center gap-2 rounded-xl bg-brand px-5 py-2.5 text-xs font-semibold tracking-wide text-white shadow-[0_8px_20px_-6px_rgba(20,125,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_12px_24px_-6px_rgba(20,125,255,0.55)] motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
          >
            <span>Explore Work</span>
            <ArrowRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              aria-hidden="true"
            />
          </a>

          <a
            href="#contact"
            onClick={(e) => handleSectionJump(e, 'contact')}
            className="inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-5 py-2.5 text-xs font-semibold tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
          >
            <span>Get in Touch</span>
          </a>

          <a
            href={RESUME_PDF_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Resume PDF (opens in a new tab)"
            className="group inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-4 py-2.5 text-xs font-semibold tracking-wide text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
          >
            <FileText className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
            <span>View Resume</span>
            <ArrowUpRight
              className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
              aria-hidden="true"
            />
          </a>

          <div className="ml-auto flex items-center gap-2">
            {ABOUT_PROFILE.profileLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.label} profile (opens in a new tab)`}
                title={link.label}
                className="inline-flex items-center justify-center rounded-xl border border-border bg-canvas p-2.5 text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                {link.id === 'github' ? (
                  <FiGithub className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FiLinkedin className="h-4 w-4" aria-hidden="true" />
                )}
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : itemVariants}
          className="border-t border-border pt-5"
        >
          <div className="flex items-center gap-2 text-sm font-medium text-ink">
            <MapPin
              className="h-4 w-4 shrink-0 text-brand"
              aria-hidden="true"
            />
            <span>{content.location}</span>
          </div>

          <ul
            aria-label="Professional roles and areas of focus"
            className="mt-3.5 flex flex-wrap gap-x-5 gap-y-2 text-sm text-ink-muted"
          >
            {content.focusAreas.map((area) => (
              <li
                key={area}
                className="flex items-center gap-2 transition-colors duration-200 hover:text-ink"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-brand"
                />
                <span>{area}.</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          variants={prefersReducedMotion ? undefined : itemVariants}
          className="border-t border-border pt-5"
        >
          <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
            Technology Interests
          </h3>

          <ul
            aria-label="Technologies and tools of interest"
            className="mt-3 flex flex-wrap gap-2"
          >
            {content.technologyInterests.map((tech) => (
              <li key={tech}>
                <span className="inline-flex items-center rounded-full border border-border bg-canvas px-3 py-1 font-mono text-xs font-medium leading-5 text-ink transition-colors duration-200 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none">
                  {tech}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </motion.div>
    </section>
  );
}
