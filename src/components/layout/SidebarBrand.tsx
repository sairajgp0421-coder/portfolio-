import type { MouseEvent } from 'react';
import { cn } from '@/utils/cn';
import { scrollToTop } from '@/utils/scroll';

interface SidebarBrandProps {
  name: string;
  titles: readonly string[];
  className?: string;
}

/**
 * Displays the developer's primary name heading and professional role titles.
 */
export function SidebarBrand({ name, titles, className }: SidebarBrandProps) {
  const handleBrandClick = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToTop();
  };

  return (
    <div className={cn(className)}>
      <h1 className="font-display text-3xl font-bold leading-tight tracking-tight text-ink sm:text-4xl xl:text-[2.65rem]">
        <a
          href="#top"
          onClick={handleBrandClick}
          className="inline-block transition-colors duration-200 hover:text-brand"
        >
          {name}
        </a>
      </h1>

      <div className="mt-3 space-y-0.5 text-base font-medium tracking-tight text-ink/80 sm:text-lg">
        {titles.map((title) => (
          <p key={title}>{title}</p>
        ))}
      </div>
    </div>
  );
}
