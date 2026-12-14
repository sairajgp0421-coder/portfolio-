/**
 * Smoothly scrolls to a section element by ID, respecting prefers-reduced-motion.
 */
export function scrollToSection(sectionId: string): void {
  const target = document.getElementById(sectionId);
  if (!target) {
    return;
  }

  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  target.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });

  if (window.history.replaceState) {
    window.history.replaceState(null, '', `#${sectionId}`);
  }
}

/**
 * Smoothly scrolls to the top of the document and resets the URL hash.
 */
export function scrollToTop(): void {
  const prefersReducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches;

  window.scrollTo({
    top: 0,
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
  });

  if (window.history.replaceState) {
    window.history.replaceState(null, '', '#top');
  }
}
