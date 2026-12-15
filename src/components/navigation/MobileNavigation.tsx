import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { FileText, Menu, X } from 'lucide-react';
import type { NavItem, SectionId, SocialLinkItem } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection, scrollToTop } from '@/utils/scroll';
import { SocialLinks } from '@/components/common/SocialLinks';

interface MobileNavigationProps {
  brandName: string;
  navItems: readonly NavItem[];
  socialLinks: readonly SocialLinkItem[];
  activeSection: SectionId;
  onOpenResume?: () => void;
}

/**
 * Compact sticky top navigation bar and accessible collapsible panel
 * for tablet and mobile viewports where the fixed desktop sidebar is hidden.
 */
export function MobileNavigation({
  brandName,
  navItems,
  socialLinks,
  activeSection,
  onOpenResume,
}: MobileNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsOpen(false);
      }
    };

    mediaQuery.addEventListener('change', handleViewportChange);
    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, []);

  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    setIsOpen(false);
    scrollToSection(sectionId);
  };

  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setIsOpen(false);
    scrollToTop();
  };

  const handleResumeClick = (event: MouseEvent<HTMLAnchorElement>) => {
    setIsOpen(false);
    if (
      !onOpenResume ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    onOpenResume();
  };

  return (
    <div className="sticky top-0 z-40 border-b border-border bg-white/90 backdrop-blur-md lg:hidden">
      <div className="mx-auto flex h-14 max-w-[1280px] items-center justify-between gap-3 px-5 sm:px-8 md:px-12">
        <a
          href="#top"
          onClick={handleBrandClick}
          className="flex min-w-0 items-center gap-2.5 font-display text-xs font-semibold tracking-wide text-ink transition-colors hover:text-brand sm:text-sm"
        >
          <span
            aria-hidden="true"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-brand/20 bg-blue-soft font-mono text-xs font-semibold text-brand"
          >
            PS
          </span>
          <span className="truncate">{brandName}</span>
        </a>

        <button
          ref={toggleButtonRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex shrink-0 items-center justify-center rounded-lg border border-border bg-canvas p-2 text-ink transition-all duration-200 hover:border-brand/40 hover:bg-blue-soft hover:text-brand motion-reduce:transition-none"
        >
          {isOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="mobile-navigation-drawer"
            aria-label="Mobile section navigation"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-40 border-b border-border bg-white/95 px-5 py-5 shadow-[0_20px_40px_-16px_rgba(11,23,48,0.12)] backdrop-blur-md sm:px-8 md:px-12"
          >
            <ul className="space-y-1">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      aria-current={isActive ? 'location' : undefined}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      className={cn(
                        'flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] transition-colors',
                        isActive
                          ? 'bg-blue-soft text-brand'
                          : 'text-ink hover:bg-surface-muted hover:text-brand'
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-0.5 rounded-full transition-all duration-200',
                            isActive ? 'w-7 bg-brand' : 'w-4 bg-slate-muted'
                          )}
                        />
                        <span>{item.label}</span>
                      </span>
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 rounded-full bg-brand"
                        />
                      )}
                    </a>
                  </li>
                );
              })}

              <li>
                <a
                  href="/resume"
                  onClick={handleResumeClick}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-ink transition-colors hover:bg-surface-muted hover:text-brand"
                >
                  <span className="flex items-center gap-3">
                    <span
                      aria-hidden="true"
                      className="h-0.5 w-4 rounded-full bg-slate-muted transition-all duration-200"
                    />
                    <span className="inline-flex items-center gap-1.5">
                      <FileText className="h-3.5 w-3.5 shrink-0 text-brand" aria-hidden="true" />
                      <span>Resume</span>
                    </span>
                  </span>
                </a>
              </li>
            </ul>

            <div className="mt-5 border-t border-border pt-4">
              <SocialLinks
                links={socialLinks}
                onItemSelect={() => setIsOpen(false)}
              />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </div>
  );
}
