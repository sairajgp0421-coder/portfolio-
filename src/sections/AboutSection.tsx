import { ArrowUpRight } from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import type { AboutContent, ProfileLink } from '@/types';
import { SectionContainer } from '@/components/common/SectionContainer';

interface AboutSectionProps {
  content: AboutContent;
}

function renderProfileIcon(id: ProfileLink['id']) {
  const iconClass = 'h-4 w-4 shrink-0';
  return id === 'github' ? (
    <FiGithub className={iconClass} aria-hidden="true" />
  ) : (
    <FiLinkedin className={iconClass} aria-hidden="true" />
  );
}

/**
 * 01 — ABOUT section presenting Sairaj Prajapati's introduction, educational and
 * developer background, core technical focus, development philosophy, and profile links.
 */
export function AboutSection({ content }: AboutSectionProps) {
  const { education, interests, location, profileLinks } = content;

  return (
    <SectionContainer
      id="about"
      title={content.heading}
      className="ambient-about"
    >
      <div className="space-y-7">
        <div className="section-heading-rule hidden border-b border-border pb-3 lg:block">
          <p
            aria-hidden="true"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand"
          >
            {content.heading}
          </p>
        </div>

        <div className="space-y-6 rounded-2xl border border-border bg-surface p-6 shadow-[0_8px_28px_-16px_rgba(11,23,48,0.08)] sm:p-7">
          <div className="max-w-xl space-y-2.5 text-base leading-relaxed text-ink-muted">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Introduction &amp; Background
            </h3>
            <p>
              I&apos;m{' '}
              <span className="font-semibold text-ink">Sairaj Prajapati</span>,
              an Information Technology student based in{' '}
              <span className="font-semibold text-ink">{location}</span>,
              currently pursuing a{' '}
              <span className="font-semibold text-brand">
                {education.program}
              </span>
              . My focus is on building practical digital products and modern
              web applications by combining technical development, design
              thinking, and structured problem-solving.
            </p>
          </div>

          <div className="max-w-xl space-y-3 border-t border-border pt-5 text-base leading-relaxed text-ink-muted">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Core Technical Focus &amp; Interests
            </h3>
            <p>
              Across{' '}
              <span className="font-semibold text-ink">
                Frontend &amp; Backend Development
              </span>
              ,{' '}
              <span className="font-semibold text-ink">
                Mobile App Development
              </span>
              , <span className="font-semibold text-ink">Data Science</span>,{' '}
              <span className="font-semibold text-ink">IoT Development</span>,
              and{' '}
              <span className="font-semibold text-ink">Digital Marketing</span>,
              I enjoy building modern responsive websites, crafting clear
              frontend interfaces, and connecting backend services with reliable
              database integration. I&apos;m dedicated to creating practical
              software solutions that improve usability and user experience
              while exploring new development technologies.
            </p>

            {interests.length > 0 && (
              <ul
                aria-label="Core development interests"
                className="flex flex-wrap gap-2 pt-1"
              >
                {interests.map((interest) => (
                  <li key={interest}>
                    <span className="inline-flex items-center rounded-full border border-brand/15 bg-blue-soft px-3 py-1 font-mono text-xs font-medium leading-5 text-brand">
                      {interest}
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="max-w-xl space-y-2.5 border-t border-border pt-5 text-base leading-relaxed text-ink-muted">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Learning &amp; Working Philosophy
            </h3>
            <p>
              My approach to development centers on writing{' '}
              <span className="font-semibold text-brand">
                clean and maintainable code
              </span>
              , applying practical problem-solving, and designing functional,
              user-friendly interfaces. I value continuous learning, thoughtful
              collaboration, and hands-on experimentation to steadily refine
              every project I build.
            </p>
          </div>

          <div className="max-w-xl border-t border-border pt-5">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-ink">
              Profiles
            </h3>

            <ul
              aria-label="External developer profiles"
              className="mt-3 flex flex-wrap items-center gap-4"
            >
              {profileLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${link.label} profile (opens in a new tab)`}
                    className="group inline-flex items-center gap-2 rounded-xl border border-border bg-canvas px-4 py-2 text-sm font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
                  >
                    {renderProfileIcon(link.id)}
                    <span>{link.label}</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                      aria-hidden="true"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
