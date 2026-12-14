import { useEffect, type RefObject } from 'react';

/**
 * Updates CSS custom properties (--spotlight-x, --spotlight-y) on the target overlay
 * for a subtle Brittany Chiang-style ambient radial cursor glow on fine-pointer devices.
 */
export function useMouseSpotlight(ref: RefObject<HTMLDivElement | null>): void {
  useEffect(() => {
    const supportsHover = window.matchMedia('(pointer: fine)').matches;
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!supportsHover || prefersReducedMotion) {
      return;
    }

    const handlePointerMove = (event: PointerEvent) => {
      const el = ref.current;
      if (!el) {
        return;
      }
      el.style.setProperty('--spotlight-x', `${event.clientX}px`);
      el.style.setProperty('--spotlight-y', `${event.clientY}px`);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, [ref]);
}
