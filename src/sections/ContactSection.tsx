import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  FileText,
  Loader2,
  Mail,
  MapPin,
} from 'lucide-react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import type { ContactContent, SocialLinkItem } from '@/types';
import { RESUME_PDF_URL } from '@/pages/ResumePage';
import {
  MESSAGE_MAX_LENGTH,
  hasFormErrors,
  submitCollaborationForm,
  validateCollaborationForm,
  type CollaborationFormErrors,
  type CollaborationFormValues,
} from '@/utils/collaborationForm';
import { cn } from '@/utils/cn';
import { SectionContainer } from '@/components/common/SectionContainer';
import { SocialLinks } from '@/components/common/SocialLinks';

interface ContactSectionProps {
  content: ContactContent;
  socialLinks: readonly SocialLinkItem[];
}

const INITIAL_VALUES: CollaborationFormValues = {
  name: '',
  email: '',
  message: '',
};

/**
 * 05 — CONTACT section featuring direct mailto interaction, an integrated
 * Telegram-backed collaboration form, verified profile links, location,
 * and mobile-only reused SocialLinks in the Light Theme design system.
 */
export function ContactSection({ content, socialLinks }: ContactSectionProps) {
  const [values, setValues] = useState<CollaborationFormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<CollaborationFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{
    type: 'idle' | 'success' | 'error';
    message?: string;
  }>({ type: 'idle' });

  const isSubmittingRef = useRef(false);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const emailInputRef = useRef<HTMLInputElement>(null);
  const messageInputRef = useRef<HTMLTextAreaElement>(null);

  const handleFieldChange = (
    field: keyof CollaborationFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));

    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }

    if (submitStatus.type !== 'idle') {
      setSubmitStatus({ type: 'idle' });
    }
  };

  const focusFirstError = (validationErrors: CollaborationFormErrors) => {
    if (validationErrors.name) {
      nameInputRef.current?.focus();
    } else if (validationErrors.email) {
      emailInputRef.current?.focus();
    } else if (validationErrors.message) {
      messageInputRef.current?.focus();
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmittingRef.current || isSubmitting) {
      return;
    }

    const validationErrors = validateCollaborationForm(values);
    if (hasFormErrors(validationErrors)) {
      setErrors(validationErrors);
      setSubmitStatus({ type: 'idle' });
      focusFirstError(validationErrors);
      return;
    }

    setErrors({});
    setSubmitStatus({ type: 'idle' });
    isSubmittingRef.current = true;
    setIsSubmitting(true);

    try {
      const result = await submitCollaborationForm({
        values,
      });

      if (result.ok) {
        setValues(INITIAL_VALUES);
        setErrors({});
        setSubmitStatus({
          type: 'success',
          message:
            'Thank you! Your message has been sent successfully. I will get back to you soon.',
        });
      } else {
        if (result.fieldErrors) {
          setErrors(result.fieldErrors);
          focusFirstError(result.fieldErrors);
        }
        setSubmitStatus({
          type: 'error',
          message:
            result.errorMessage ??
            'Something went wrong while sending your message. Please try again.',
        });
      }
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };

  return (
    <SectionContainer
      id="contact"
      title={content.heading}
      className="ambient-contact mb-12 md:mb-16 lg:mb-20"
    >
      <div className="space-y-8">
        <div className="section-heading-rule hidden border-b border-border pb-3 lg:block">
          <p
            aria-hidden="true"
            className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-brand"
          >
            {content.heading}
          </p>
        </div>

        <div className="max-w-xl space-y-3">
          <p className="font-display text-lg font-semibold leading-relaxed text-ink sm:text-xl">
            {content.intro}
          </p>

          <p className="text-base leading-relaxed text-ink-muted">
            {content.supportingText}
          </p>
        </div>

        <div>
          <a
            href={`mailto:${content.email}`}
            aria-label={`Send an email to ${content.name} at ${content.email}`}
            className="group inline-flex items-center gap-2.5 rounded-xl border border-brand/25 bg-blue-soft px-5 py-3 font-mono text-xs font-semibold tracking-wide text-brand transition-all duration-200 hover:-translate-y-0.5 hover:border-brand hover:bg-brand hover:text-white hover:shadow-[0_10px_24px_-8px_rgba(20,125,255,0.45)] motion-reduce:transition-none motion-reduce:hover:translate-y-0"
          >
            <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{content.email}</span>
          </a>
        </div>

        <div className="relative max-w-xl rounded-2xl border border-border bg-surface p-6 shadow-[0_10px_32px_-16px_rgba(11,23,48,0.1)] sm:p-7">
          <div className="border-b border-border pb-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-brand">
              LET&apos;S BUILD SOMETHING TOGETHER
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              Have an idea, project, or exciting opportunity? I&apos;d love to
              hear about it. Share your thoughts and let&apos;s explore what we
              can create together.
            </p>
          </div>

          {submitStatus.type === 'success' && (
            <div
              role="status"
              aria-live="polite"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800"
            >
              <CheckCircle2
                className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <p>{submitStatus.message}</p>
            </div>
          )}

          {submitStatus.type === 'error' && (
            <div
              role="alert"
              className="mt-4 flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0 text-rose-600"
                aria-hidden="true"
              />
              <p>{submitStatus.message}</p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            noValidate
            aria-busy={isSubmitting}
            className="mt-5 space-y-4"
          >
            <div>
              <label
                htmlFor="contact-name"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
              >
                Your Name <span className="text-brand">*</span>
              </label>
              <input
                ref={nameInputRef}
                id="contact-name"
                name="name"
                type="text"
                required
                autoComplete="name"
                disabled={isSubmitting}
                value={values.name}
                onChange={(e) => handleFieldChange('name', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Enter your full name"
                className={cn(
                  'mt-1.5 w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-70',
                  errors.name
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-border focus:border-brand focus:ring-brand/20'
                )}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-rose-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
              >
                Your Email Address <span className="text-brand">*</span>
              </label>
              <input
                ref={emailInputRef}
                id="contact-email"
                name="email"
                type="email"
                required
                autoComplete="email"
                disabled={isSubmitting}
                value={values.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? 'contact-email-error' : undefined
                }
                placeholder="you@example.com"
                className={cn(
                  'mt-1.5 w-full rounded-xl border bg-surface px-4 py-2.5 text-sm text-ink placeholder:text-slate-muted transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-70',
                  errors.email
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-border focus:border-brand focus:ring-brand/20'
                )}
              />
              {errors.email && (
                <p
                  id="contact-email-error"
                  className="mt-1.5 text-xs font-medium text-rose-600"
                >
                  {errors.email}
                </p>
              )}
            </div>

            <div>
              <div className="flex items-center justify-between gap-2">
                <label
                  htmlFor="contact-message"
                  className="block font-mono text-xs font-semibold uppercase tracking-wider text-ink"
                >
                  Your Message <span className="text-brand">*</span>
                </label>
                <span
                  id="contact-message-count"
                  className="font-mono text-[11px] text-ink-muted"
                >
                  {values.message.trim().length} / {MESSAGE_MAX_LENGTH}
                </span>
              </div>
              <textarea
                ref={messageInputRef}
                id="contact-message"
                name="message"
                rows={4}
                required
                disabled={isSubmitting}
                value={values.message}
                onChange={(e) => handleFieldChange('message', e.target.value)}
                aria-required="true"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={
                  errors.message
                    ? 'contact-message-error contact-message-count'
                    : 'contact-message-count'
                }
                placeholder="Tell me about your project, idea, or collaboration opportunity..."
                className={cn(
                  'mt-1.5 w-full resize-y rounded-xl border bg-surface px-4 py-3 text-sm leading-relaxed text-ink placeholder:text-slate-muted transition-colors duration-200 focus:outline-none focus:ring-2 disabled:cursor-not-allowed disabled:bg-surface-muted disabled:opacity-70',
                  errors.message
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-border focus:border-brand focus:ring-brand/20'
                )}
              />
              {errors.message && (
                <p
                  id="contact-message-error"
                  className="mt-1.5 text-xs font-medium text-rose-600"
                >
                  {errors.message}
                </p>
              )}
            </div>

            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 text-xs font-semibold tracking-wide text-white shadow-[0_8px_20px_-6px_rgba(20,125,255,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-hover hover:shadow-[0_12px_26px_-6px_rgba(20,125,255,0.55)] disabled:pointer-events-none disabled:opacity-65 motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:text-sm"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      className="h-4 w-4 animate-spin motion-reduce:animate-none"
                      aria-hidden="true"
                    />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send Message</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
                      aria-hidden="true"
                    />
                  </>
                )}
              </button>
            </div>
          </form>
        </div>

        <div className="max-w-xl space-y-4 border-t border-border pt-6 text-sm">
          <div className="flex items-center gap-2 font-medium text-ink">
            <MapPin className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
            <span>{content.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={content.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <FiGithub className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>GitHub</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </a>

            <a
              href={content.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <FiLinkedin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>LinkedIn</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </a>

            <a
              href={RESUME_PDF_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Resume PDF (opens in a new tab)"
              className="group inline-flex items-center gap-2 rounded-xl border border-border bg-surface px-4 py-2 font-medium text-ink transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <FileText className="h-4 w-4 shrink-0 text-brand" aria-hidden="true" />
              <span>Resume (PDF)</span>
              <ArrowUpRight
                className="h-3.5 w-3.5 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* Reuse SocialLinks only below desktop breakpoint to avoid duplicating sidebar icons */}
          <div className="pt-2 lg:hidden">
            <SocialLinks links={socialLinks} />
          </div>
        </div>
      </div>
    </SectionContainer>
  );
}
