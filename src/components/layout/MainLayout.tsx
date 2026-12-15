import { useRef, type ReactNode } from 'react';
import type { NavItem, SectionId, SiteIdentity, SocialLinkItem } from '@/types';
import { useMouseSpotlight } from '@/hooks/useMouseSpotlight';
import { ScrollProgress } from '@/components/common/ScrollProgress';
import { Sidebar } from '@/components/layout/Sidebar';
import { SidebarBrand } from '@/components/layout/SidebarBrand';
import { SidebarIntroduction } from '@/components/layout/SidebarIntroduction';
import { SocialLinks } from '@/components/common/SocialLinks';
import { Footer } from '@/components/layout/Footer';
import { MobileNavigation } from '@/components/navigation/MobileNavigation';

interface MainLayoutProps {
  identity: SiteIdentity;
  navItems: readonly NavItem[];
  socialLinks: readonly SocialLinkItem[];
  activeSection: SectionId;
  onOpenResume?: () => void;
  children: ReactNode;
}

/**
 * Primary two-column responsive portfolio layout pairing the sticky desktop sidebar
 * with the right-hand scrollable content column and mobile navigation header.
 */
export function MainLayout({
  identity,
  navItems,
  socialLinks,
  activeSection,
  onOpenResume,
  children,
}: MainLayoutProps) {
  const spotlightRef = useRef<HTMLDivElement>(null);
  useMouseSpotlight(spotlightRef);

  return (
    <div id="top" className="relative min-h-screen overflow-x-clip bg-canvas text-ink-muted">
      {/* Subtle ambient cursor spotlight on desktop */}
      <div
        ref={spotlightRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-30 hidden transition duration-300 lg:block"
        style={{
          background:
            'radial-gradient(600px at var(--spotlight-x, 50%) var(--spotlight-y, 20%), rgba(20, 125, 255, 0.055), rgba(56, 189, 248, 0.03) 45%, transparent 80%)',
        }}
      />

      <ScrollProgress />

      <a
        href="#content"
        className="sr-only fixed top-4 left-4 z-50 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white shadow-md focus:not-sr-only"
      >
        Skip to Content
      </a>

      <MobileNavigation
        brandName={identity.name}
        navItems={navItems}
        socialLinks={socialLinks}
        activeSection={activeSection}
        onOpenResume={onOpenResume}
      />

      <div className="mx-auto min-h-screen max-w-[1280px] px-5 sm:px-8 md:px-12 lg:px-16 xl:px-24">
        <div className="lg:flex lg:justify-between lg:gap-10 xl:gap-16">
          <Sidebar
            identity={identity}
            navItems={navItems}
            socialLinks={socialLinks}
            activeSection={activeSection}
            onOpenResume={onOpenResume}
          />

          <main
            id="content"
            className="w-full min-w-0 pt-10 pb-16 sm:pt-12 lg:flex-1 lg:max-w-[660px] lg:py-16 xl:py-24"
          >
            {/* Non-fixed mobile/tablet hero header rendered when fixed desktop sidebar is hidden */}
            <header className="mb-14 lg:hidden">
              <SidebarBrand name={identity.name} titles={identity.titles} />
              <SidebarIntroduction introduction={identity.introduction} />
              <SocialLinks links={socialLinks} className="mt-6" />
            </header>

            {children}

            <Footer
              ownerName="Sairaj Prajapati"
              githubUrl={
                socialLinks.find((item) => item.id === 'github')?.href
              }
            />
          </main>
        </div>
      </div>
    </div>
  );
}
