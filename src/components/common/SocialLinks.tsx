import type { MouseEvent } from 'react';
import { FiGithub, FiLinkedin } from 'react-icons/fi';
import { Mail } from 'lucide-react';
import type { SocialLinkItem, SocialPlatform } from '@/types';
import { cn } from '@/utils/cn';
import { scrollToSection } from '@/utils/scroll';

interface SocialLinksProps {
  links: readonly SocialLinkItem[];
  className?: string;
  onItemSelect?: () => void;
}

function renderPlatformIcon(platform: SocialPlatform) {
  const iconClass = 'h-5 w-5';

  switch (platform) {
    case 'github':
      return <FiGithub className={iconClass} aria-hidden="true" />;
    case 'linkedin':
      return <FiLinkedin className={iconClass} aria-hidden="true" />;
    case 'email':
      return <Mail className={iconClass} aria-hidden="true" />;
  }
}

/**
 * Accessible horizontal list of developer social and contact icon links.
 */
export function SocialLinks({
  links,
  className,
  onItemSelect,
}: SocialLinksProps) {
  const handleLinkClick = (
    event: MouseEvent<HTMLAnchorElement>,
    item: SocialLinkItem
  ) => {
    if (!item.external && item.href.startsWith('#')) {
      event.preventDefault();
      scrollToSection(item.href.slice(1));
    }
    onItemSelect?.();
  };

  return (
    <ul
      aria-label="Social and contact links"
      className={cn('flex items-center gap-5', className)}
    >
      {links.map((item) => {
        const isExternal = Boolean(item.external);

        return (
          <li key={item.id} className="shrink-0">
            <a
              href={item.href}
              aria-label={item.label}
              title={item.label}
              target={isExternal ? '_blank' : undefined}
              rel={isExternal ? 'noopener noreferrer' : undefined}
              onClick={(event) => handleLinkClick(event, item)}
              className="inline-flex items-center justify-center rounded-lg border border-border bg-surface p-2 text-ink-muted transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:bg-blue-soft hover:text-brand focus-visible:bg-blue-soft focus-visible:text-brand motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              {renderPlatformIcon(item.id)}
              <span className="sr-only">{item.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
