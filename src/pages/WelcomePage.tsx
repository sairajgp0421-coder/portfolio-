import type { MouseEvent } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, MapPin } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { HERO_CONTENT } from '@/data/site';

interface WelcomePageProps {
  onExplore: () => void;
}

const WELCOME_SOCIALS = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/connectwithsairaj',
    Icon: FiGithub,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prajapati-sairaj-77a4b0375',
    Icon: FiLinkedin,
  },
] as const;

/**
 * Dedicated personal Welcome / Landing screen presented at the root route (/)
 * prior to entering the main developer portfolio.
 */
export function WelcomePage({ onExplore }: WelcomePageProps) {
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    navigate: () => void
  ) => {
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
    navigate();
  };

  return (
    <div className="relative isolate flex min-h-screen w-full items-center justify-center overflow-x-clip bg-canvas px-5 py-12 text-ink-muted sm:px-8 md:px-12">
      {/* Subtle non-interactive soft blue ambient lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            'radial-gradient(62% 52% at 50% 22%, rgba(234, 242, 255, 0.95) 0%, rgba(56, 189, 248, 0.08) 45%, transparent 78%), radial-gradient(45% 40% at 82% 82%, rgba(20, 125, 255, 0.05) 0%, transparent 72%)',
        }}
      />

      <motion.main
        initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl"
      >
        <div className="relative rounded-[20px] border border-border bg-surface p-7 shadow-[0_24px_60px_-24px_rgba(11,23,48,0.12),0_4px_16px_-6px_rgba(20,125,255,0.06)] sm:p-10 md:p-12">
          <div className="flex flex-col items-center text-center">
            {/* Actual profile photograph with soft blue ambient halo */}
            <div className="group relative isolate h-32 w-32 shrink-0 sm:h-36 sm:w-36 md:h-40 md:w-40">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-5 -z-10 rounded-full opacity-85 blur-2xl transition-opacity duration-300 group-hover:opacity-100 motion-reduce:transition-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(20, 125, 255, 0.22) 0%, rgba(56, 189, 248, 0.16) 46%, transparent 76%)',
                }}
              />
              <div className="relative h-full w-full overflow-hidden rounded-2xl border-2 border-white bg-surface-muted ring-1 ring-border shadow-[0_18px_36px_-12px_rgba(11,23,48,0.18)] transition-transform duration-300 group-hover:-translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                <img
                  src={HERO_CONTENT.photo.src}
                  alt={HERO_CONTENT.photo.alt}
                  width={160}
                  height={160}
                  loading="eager"
                  decoding="async"
                  fetchPriority="high"
                  className="h-full w-full object-cover object-[50%_14%]"
                />
              </div>
            </div>

            <div className="mt-7 inline-flex items-center rounded-full border border-brand/15 bg-blue-soft px-3.5 py-1">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-brand sm:text-xs">
                WELCOME TO MY PORTFOLIO
              </p>
            </div>

            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink sm:text-4xl md:text-[2.7rem]">
              Sairaj Prajapati
            </h1>

            <p className="mt-3 max-w-xl text-base font-medium leading-relaxed text-ink/85 sm:text-lg">
              Building Digital Experiences Through Code &amp; Creativity.
            </p>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
              Information Technology Student | Full-Stack Developer | Frontend &amp; Backend Developer
            </p>

            <div className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-ink-muted">
              <MapPin
                className="h-3.5 w-3.5 shrink-0 text-brand"
                aria-hidden="true"
              />
              <span>Ahmedabad, Gujarat, India</span>
            </div>

            <div className="mt-8 flex w-full flex-col items-center justify-center gap-5 border-t border-border pt-7 sm:flex-row sm:gap-6">
              <a
                href="/portfolio"
                onClick={(e) => handleLinkClick(e, onExplore)}
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-brand px-6 py-3 text-sm font-semibold tracking-wide text-white shadow-[0_10px_24px_-8px_rgba(20,125,255,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_14px_28px_-8px_rgba(20,125,255,0.58)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
              >
                <span>Explore My Portfolio</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                  aria-hidden="true"
                />
              </a>

              <ul
                aria-label="Developer profiles"
                className="flex items-center gap-3"
              >
                {WELCOME_SOCIALS.map(({ id, label, href, Icon }) => (
                  <li key={id}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} profile (opens in a new tab)`}
                      title={label}
                      className="inline-flex items-center justify-center rounded-xl border border-border bg-surface p-2.5 text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                    >
                      <Icon className="h-5 w-5" aria-hidden="true" />
                      <span className="sr-only">{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.main>
    </div>
  );
}
