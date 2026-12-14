import { useEffect, useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Download, ExternalLink, X } from 'lucide-react';
import type { CertificationEntry } from '@/types';

interface CertificateModalProps {
  certificate: CertificationEntry | null;
  onClose: () => void;
}

/**
 * Accessible document viewer modal presenting verified certificate metadata,
 * an embedded readable PDF preview, and direct open/download controls.
 */
export function CertificateModal({
  certificate,
  onClose,
}: CertificateModalProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!certificate) {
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
  }, [certificate, onClose]);

  return (
    <AnimatePresence>
      {certificate && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="certificate-modal-title"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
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
            className="max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-border bg-surface p-5 shadow-2xl sm:p-7"
          >
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="font-mono text-xs font-semibold tracking-wide text-brand">
                  {certificate.issuer}
                </p>
                <h3
                  id="certificate-modal-title"
                  className="mt-1 font-display text-lg font-bold tracking-tight text-ink sm:text-xl"
                >
                  {certificate.title}
                </h3>
                <p className="mt-1 text-xs text-ink-muted sm:text-sm">
                  Recipient: {certificate.recipient} · {certificate.period}
                </p>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                aria-label="Close certificate preview"
                onClick={onClose}
                className="inline-flex shrink-0 items-center justify-center rounded-xl border border-border bg-canvas p-2 text-ink-muted transition-all duration-200 hover:border-brand/40 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <iframe
                src={`${certificate.pdfUrl}#navpanes=0&view=FitH`}
                title={`${certificate.title} PDF preview`}
                className="h-[58vh] min-h-[320px] w-full rounded-xl border border-border bg-surface-muted sm:h-[66vh]"
              />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs">
              <p className="text-ink-muted">
                If the embedded viewer is limited on your browser, open or
                download the original PDF directly.
              </p>

              <div className="flex flex-wrap items-center gap-4 font-semibold">
                <a
                  href={certificate.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-brand transition-colors hover:text-brand-hover"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Open Original PDF</span>
                </a>

                <a
                  href={certificate.pdfUrl}
                  download="Sairaj-Prajapati-IBM-SkillsBuild-Certificate.pdf"
                  className="inline-flex items-center gap-1.5 text-ink transition-colors hover:text-brand"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
