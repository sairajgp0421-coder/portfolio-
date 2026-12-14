import { cn } from '@/utils/cn';

interface SidebarIntroductionProps {
  introduction: string;
  className?: string;
}

/**
 * Concise developer introduction paragraph displayed beneath the sidebar branding.
 */
export function SidebarIntroduction({
  introduction,
  className,
}: SidebarIntroductionProps) {
  return (
    <p
      className={cn(
        'mt-4 max-w-sm text-sm leading-relaxed text-ink-muted sm:text-base',
        className
      )}
    >
      {introduction}
    </p>
  );
}
