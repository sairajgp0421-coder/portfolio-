import { useEffect, useState } from 'react';
import type { SectionId } from '@/types';

/**
 * Tracks the currently active section deterministically using scroll position
 * and section bounding offsets, ensuring reliable updates on click-to-scroll
 * and bidirectional scrolling across all viewport heights.
 */
export function useActiveSection(
  sectionIds: readonly SectionId[],
  defaultSection: SectionId = 'about'
): SectionId {
  const [activeSection, setActiveSection] = useState<SectionId>(defaultSection);

  useEffect(() => {
    let frameId: number | null = null;

    const updateActiveSection = () => {
      frameId = null;

      if (window.scrollY <= 24) {
        setActiveSection(defaultSection);
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      const lastId = sectionIds[sectionIds.length - 1];

      if (nearBottom && lastId) {
        setActiveSection(lastId);
        return;
      }

      const anchorOffset = Math.min(220, window.innerHeight * 0.28);
      let current: SectionId = defaultSection;

      for (const id of sectionIds) {
        const element = document.getElementById(id);
        if (!element) {
          continue;
        }
        const { top } = element.getBoundingClientRect();
        if (top <= anchorOffset) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (frameId !== null) {
        return;
      }
      frameId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });

    return () => {
      if (frameId !== null) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, [sectionIds, defaultSection]);

  return activeSection;
}
