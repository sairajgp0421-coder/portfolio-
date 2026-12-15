import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion';
import { NAV_ITEMS, SOCIAL_LINKS } from '@/data/navigation';
import { ABOUT_PROFILE } from '@/data/profile';
import { MY_JOURNEY_CONTENT } from '@/data/journey';
import { PROJECTS_CONTENT } from '@/data/projects';
import { SKILLS_CONTENT } from '@/data/skills';
import { CONTACT_CONTENT } from '@/data/contact';
import { HERO_CONTENT, SITE_IDENTITY } from '@/data/site';
import { useActiveSection } from '@/hooks/useActiveSection';
import { MainLayout } from '@/components/layout/MainLayout';
import { WelcomePage } from '@/pages/WelcomePage';
import { ResumePage } from '@/pages/ResumePage';
import { HeroSection } from '@/sections/HeroSection';
import { AboutSection } from '@/sections/AboutSection';
import { MyJourneySection } from '@/sections/MyJourneySection';
import { ProjectsSection } from '@/sections/ProjectsSection';
import { SkillsSection } from '@/sections/SkillsSection';
import { ContactSection } from '@/sections/ContactSection';

type AppRoute = 'welcome' | 'portfolio' | 'resume';

const LEGACY_HASH_MAP: Record<string, string> = {
  projects: 'work',
  skills: 'capabilities',
};

const PORTFOLIO_HASHES = new Set([
  'introduction',
  'about',
  'work',
  'capabilities',
  'journey',
  'contact',
  'projects',
  'skills',
]);

function resolveRoute(): AppRoute {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash.replace(/^#/, '');

  if (pathname === '/resume' || pathname.startsWith('/resume/')) {
    return 'resume';
  }

  if (
    pathname === '/portfolio' ||
    pathname.startsWith('/portfolio/') ||
    (pathname === '/' && PORTFOLIO_HASHES.has(hash))
  ) {
    return 'portfolio';
  }

  return 'welcome';
}

interface PortfolioViewProps {
  onOpenResume: () => void;
}

function PortfolioView({ onOpenResume }: PortfolioViewProps) {
  const sectionIds = useMemo(
    () => NAV_ITEMS.map((item) => item.id),
    []
  );
  const activeSection = useActiveSection(sectionIds, 'about');

  useEffect(() => {
    const rawHash = window.location.hash.replace(/^#/, '');
    if (!rawHash || rawHash === 'top') {
      return;
    }

    const targetId = LEGACY_HASH_MAP[rawHash] ?? rawHash;
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'auto', block: 'start' });
    }
  }, []);

  return (
    <MainLayout
      identity={SITE_IDENTITY}
      navItems={NAV_ITEMS}
      socialLinks={SOCIAL_LINKS}
      activeSection={activeSection}
      onOpenResume={onOpenResume}
    >
      <HeroSection content={HERO_CONTENT} />

      <AboutSection content={ABOUT_PROFILE} />

      <ProjectsSection content={PROJECTS_CONTENT} />

      <SkillsSection content={SKILLS_CONTENT} />

      <MyJourneySection content={MY_JOURNEY_CONTENT} />

      <ContactSection content={CONTACT_CONTENT} socialLinks={SOCIAL_LINKS} />
    </MainLayout>
  );
}

function AppContent() {
  const [route, setRoute] = useState<AppRoute>(() => resolveRoute());
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handlePopState = () => {
      setRoute(resolveRoute());
    };

    window.addEventListener('popstate', handlePopState);
    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  useEffect(() => {
    document.title =
      route === 'resume'
        ? 'Sairaj Prajapati — Resume'
        : 'Sairaj Prajapati | Full-Stack Web Developer';
  }, [route]);

  const navigateTo = useCallback((targetRoute: AppRoute, targetPath: string) => {
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ view: targetRoute }, '', targetPath);
    }
    setRoute(targetRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleExplorePortfolio = useCallback(() => {
    navigateTo('portfolio', '/portfolio');
  }, [navigateTo]);

  const handleOpenResume = useCallback(() => {
    navigateTo('resume', '/resume');
  }, [navigateTo]);

  return (
    <AnimatePresence mode="wait" initial={false}>
      {route === 'welcome' ? (
        <motion.div
          key="welcome"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <WelcomePage onExplore={handleExplorePortfolio} />
        </motion.div>
      ) : route === 'resume' ? (
        <motion.div
          key="resume"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
        >
          <ResumePage onBackToPortfolio={handleExplorePortfolio} />
        </motion.div>
      ) : (
        <motion.div
          key="portfolio"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
        >
          <PortfolioView onOpenResume={handleOpenResume} />
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <AppContent />
    </MotionConfig>
  );
}

export default App;
