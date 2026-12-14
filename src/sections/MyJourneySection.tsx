import { useCallback, useRef, useState } from 'react';
import {
  Award,
  Calendar,
  ExternalLink,
  FileText,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import type { MyJourneyContent } from '@/data/journey';
import type { CertificationEntry } from '@/types';
import { SectionContainer } from '@/components/common/SectionContainer';
import { CertificateModal } from '@/components/about/CertificateModal';

interface MyJourneySectionProps {
  content: MyJourneyContent;
}

/**
 * 04 — JOURNEY vertical timeline combining verified educational milestones
 * and verified training certifications in the Light Theme Midnight Blue & Electric Blue system.
 */
export function MyJourneySection({ content }: MyJourneySectionProps) {
  const [activeCertificate, setActiveCertificate] =
    useState<CertificationEntry | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const handleOpenCertificate = useCallback(
    (cert: CertificationEntry, trigger: HTMLButtonElement) => {
      lastTriggerRef.current = trigger;
      setActiveCertificate(cert);
    },
    []
  );

  const handleCloseCertificate = useCallback(() => {
    setActiveCertificate(null);
    requestAnimationFrame(() => {
      lastTriggerRef.current?.focus();
    });
  }, []);

  return (
    <SectionContainer
      id="journey"
      title={content.heading}
      className="relative isolate"
    >
      {/* Subtle non-interactive soft blue accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-x-4 -inset-y-6 -z-10 rounded-3xl sm:-inset-x-6"
        style={{
          background:
            'radial-gradient(60% 55% at 80% 30%, rgba(234, 242, 255, 0.75) 0%, rgba(56, 189, 248, 0.05) 48%, transparent 78%)',
        }}
      />

      <div className="space-y-8">
        <div className="section-heading-rule hidden border-b border-border pb-3 lg:block">
          <p
            aria-hidden="true"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand"
          >
            {content.heading}
          </p>
        </div>

        <div className="max-w-xl space-y-2">
          <h3 className="font-display text-xl font-bold tracking-tight text-ink sm:text-2xl">
            {content.title}
          </h3>
          <p className="text-sm leading-relaxed text-ink-muted md:text-base">
            {content.subtitle}
          </p>
        </div>

        <ol
          aria-label="Education and certification timeline"
          className="relative max-w-xl space-y-5 pl-9 before:pointer-events-none before:absolute before:top-3 before:bottom-3 before:left-[11px] before:w-0.5 before:rounded-full before:bg-gradient-to-b before:from-brand/70 before:via-sky/60 before:to-border sm:pl-10"
        >
          {content.entries.map((entry) => {
            if (entry.kind === 'education') {
              return (
                <li key={entry.id} className="group relative">
                  <span
                    aria-hidden="true"
                    className="absolute top-4 -left-9 inline-flex h-6 w-6 items-center justify-center rounded-full border border-brand/35 bg-surface text-brand shadow-sm transition-colors duration-200 group-hover:border-brand group-hover:bg-blue-soft sm:-left-10 motion-reduce:transition-none"
                  >
                    <GraduationCap className="h-3.5 w-3.5" />
                  </span>

                  <article className="rounded-2xl border border-border bg-surface p-5 shadow-[0_6px_24px_-14px_rgba(11,23,48,0.08)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-[0_14px_30px_-14px_rgba(11,23,48,0.12)] sm:p-6 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/15 bg-blue-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-brand">
                        {entry.badgeLabel}
                      </span>

                      {entry.duration && (
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-ink">
                          <Calendar
                            className="h-3.5 w-3.5 text-brand"
                            aria-hidden="true"
                          />
                          <span>{entry.duration}</span>
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3 font-display text-base font-bold leading-snug text-ink sm:text-lg">
                      {entry.title}
                    </h4>

                    <p className="mt-1.5 text-sm font-medium text-ink/85">
                      {entry.institution}
                    </p>

                    {entry.location && (
                      <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                        <MapPin
                          className="h-3.5 w-3.5 shrink-0 text-brand"
                          aria-hidden="true"
                        />
                        <span>{entry.location}</span>
                      </p>
                    )}
                  </article>
                </li>
              );
            }

            const { certificate } = entry;

            return (
              <li key={entry.id} className="group relative">
                <span
                  aria-hidden="true"
                  className="absolute top-4 -left-9 inline-flex h-6 w-6 items-center justify-center rounded-full border border-sky/60 bg-surface text-brand shadow-sm transition-colors duration-200 group-hover:border-brand group-hover:bg-blue-soft sm:-left-10 motion-reduce:transition-none"
                >
                  <Award className="h-3.5 w-3.5" />
                </span>

                <article className="rounded-2xl border border-brand/20 bg-surface p-5 shadow-[0_8px_28px_-14px_rgba(20,125,255,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/45 hover:shadow-[0_16px_34px_-14px_rgba(20,125,255,0.18)] sm:p-6 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-sky/40 bg-sky/10 px-2.5 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                      {entry.badgeLabel}
                    </span>

                    <span className="font-mono text-xs font-medium text-ink-muted">
                      {certificate.period}
                    </span>
                  </div>

                  <p className="mt-3 font-mono text-xs font-semibold text-brand">
                    {certificate.issuer}
                  </p>

                  <h4 className="mt-1 font-display text-base font-bold leading-snug text-ink sm:text-lg">
                    {certificate.title}
                  </h4>

                  <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                    {certificate.programInfo}
                  </p>

                  <p className="mt-2 font-mono text-xs text-ink-muted">
                    Recipient: {certificate.recipient}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-border pt-4 text-xs font-semibold">
                    <button
                      type="button"
                      onClick={(event) =>
                        handleOpenCertificate(certificate, event.currentTarget)
                      }
                      className="inline-flex items-center gap-2 rounded-lg bg-brand px-3.5 py-2 font-mono text-xs font-semibold text-white shadow-[0_6px_16px_-6px_rgba(20,125,255,0.45)] transition-all duration-200 hover:bg-brand-hover motion-reduce:transition-none"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>View Certificate</span>
                    </button>

                    <a
                      href={certificate.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${certificate.title} PDF in a new tab`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-canvas px-3.5 py-2 text-ink transition-colors duration-200 hover:border-brand/35 hover:bg-blue-soft hover:text-brand"
                    >
                      <span>Open PDF</span>
                      <ExternalLink
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ol>
      </div>

      <CertificateModal
        certificate={activeCertificate}
        onClose={handleCloseCertificate}
      />
    </SectionContainer>
  );
}
