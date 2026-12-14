import type { MouseEvent } from 'react';
import type { NavItem, SectionId } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection } from '@/utils/scroll';

interface NavigationMenuProps {
  items: readonly NavItem[];
  activeSection: SectionId;
  className?: string;
}

/**
 * Vertical desktop navigation menu with uppercase minimal labels,
 * thin horizontal active indicators, and teal active styling.
 */
export function NavigationMenu({
  items,
  activeSection,
  className,
}: NavigationMenuProps) {
  const handleNavClick = (
    event: MouseEvent<HTMLAnchorElement>,
    sectionId: SectionId
  ) => {
    event.preventDefault();
    scrollToSection(sectionId);
  };

  return (
    <nav className={cn(className)} aria-label="In-page jump links">
      <ul className="w-max space-y-1">
        {items.map((item) => {
          const isActive = activeSection === item.id;

          return (
            <li key={item.id}>
              <a
                href={item.href}
                aria-current={isActive ? 'location' : undefined}
                onClick={(e) => handleNavClick(e, item.id)}
                className="group flex items-center py-2.5 focus-visible:outline-offset-4"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'mr-4 h-0.5 rounded-full transition-all duration-300 ease-out motion-reduce:transition-none',
                    isActive
                      ? 'w-14 bg-brand'
                      : 'w-7 bg-slate-muted group-hover:w-12 group-hover:bg-ink group-focus-visible:w-14 group-focus-visible:bg-brand'
                  )}
                />
                <span
                  className={cn(
                    'text-xs font-semibold uppercase tracking-[0.18em] transition-colors duration-200 motion-reduce:transition-none',
                    isActive
                      ? 'text-brand'
                      : 'text-ink-muted group-hover:text-ink group-focus-visible:text-brand'
                  )}
                >
                  {item.label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
