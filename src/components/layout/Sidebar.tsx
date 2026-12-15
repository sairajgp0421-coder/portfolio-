import type { NavItem, SectionId, SiteIdentity, SocialLinkItem } from '@/types';
import { SidebarBrand } from '@/components/layout/SidebarBrand';
import { SidebarIntroduction } from '@/components/layout/SidebarIntroduction';
import { NavigationMenu } from '@/components/navigation/NavigationMenu';
import { SocialLinks } from '@/components/common/SocialLinks';

interface SidebarProps {
  identity: SiteIdentity;
  navItems: readonly NavItem[];
  socialLinks: readonly SocialLinkItem[];
  activeSection: SectionId;
  onOpenResume?: () => void;
}

/**
 * Fixed/sticky desktop left sidebar (~40% width with max-width constraint)
 * organizing developer branding, introduction, vertical navigation, and social links.
 */
export function Sidebar({
  identity,
  navItems,
  socialLinks,
  activeSection,
  onOpenResume,
}: SidebarProps) {
  return (
    <aside
      aria-label="Developer introduction and primary navigation"
      className="hidden lg:sticky lg:top-0 lg:flex lg:h-screen lg:max-h-screen lg:w-[40%] lg:max-w-[460px] lg:shrink-0 lg:flex-col lg:justify-between lg:py-16 xl:py-24"
    >
      <div>
        <SidebarBrand name={identity.name} titles={identity.titles} />
        <SidebarIntroduction introduction={identity.introduction} />
        <NavigationMenu
          items={navItems}
          activeSection={activeSection}
          onOpenResume={onOpenResume}
          className="mt-10 xl:mt-14"
        />
      </div>

      <SocialLinks links={socialLinks} />
    </aside>
  );
}
