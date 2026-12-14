import type { SkillsContent } from '@/types';

/**
 * Centralized Skills & Technologies dataset.
 *
 * Only entries with `verified: true` (supported by the portfolio's existing
 * verified profile, project brief, environment, or user-confirmed list) are
 * rendered in the UI. Unverified proposed entries remain `verified: false`
 * until confirmed from resume or project documentation.
 */
export const SKILLS_CONTENT: SkillsContent = {
  heading: '03 — CAPABILITIES',
  introNote:
    'Core languages, frameworks, platforms, and tools actively used across web, mobile, and product development.',
  categories: [
    { id: 'frontend', label: 'FRONTEND DEVELOPMENT' },
    { id: 'backend', label: 'BACKEND DEVELOPMENT' },
    { id: 'database', label: 'DATABASE & BACKEND SERVICES' },
    { id: 'application', label: 'MOBILE APP DEVELOPMENT' },
    { id: 'tools', label: 'TOOLS & TECHNOLOGIES' },
    { id: 'design', label: 'DESIGN & DIGITAL' },
  ],
  skills: [
    // Frontend Development
    {
      name: 'HTML',
      category: 'frontend',
      icon: 'html',
      verified: true,
      url: 'https://developer.mozilla.org/en-US/docs/Web/HTML',
    },
    {
      name: 'CSS',
      category: 'frontend',
      icon: 'css',
      verified: true,
      url: 'https://developer.mozilla.org/en-US/docs/Web/CSS',
    },
    {
      name: 'JavaScript',
      category: 'frontend',
      icon: 'javascript',
      verified: true,
      url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript',
    },
    {
      name: 'React.js',
      category: 'frontend',
      icon: 'react',
      verified: true,
      url: 'https://react.dev/',
    },
    {
      name: 'Tailwind CSS',
      category: 'frontend',
      icon: 'tailwind',
      verified: true,
      url: 'https://tailwindcss.com/',
    },

    // Backend & Database
    {
      name: 'Java',
      category: 'backend',
      icon: 'java',
      verified: true,
      url: 'https://www.oracle.com/java/',
    },
    {
      name: 'Python',
      category: 'backend',
      icon: 'python',
      verified: true,
      url: 'https://www.python.org/',
    },
    {
      name: 'Node.js',
      category: 'backend',
      icon: 'nodejs',
      verified: true,
      url: 'https://nodejs.org/',
    },
    {
      name: 'Firebase',
      category: 'database',
      icon: 'firebase',
      verified: true,
      url: 'https://firebase.google.com/',
    },
    {
      name: 'Supabase',
      category: 'database',
      icon: 'supabase',
      verified: true,
      url: 'https://supabase.com/',
    },
    {
      name: 'MySQL',
      category: 'database',
      icon: 'mysql',
      verified: true,
      url: 'https://www.mysql.com/',
    },
    {
      name: 'REST APIs',
      category: 'backend',
      icon: 'rest-api',
      verified: false,
      url: 'https://restfulapi.net/',
    },

    // Application Development
    {
      name: 'Flutter',
      category: 'application',
      icon: 'flutter',
      verified: true,
      url: 'https://flutter.dev/',
    },
    {
      name: 'Dart',
      category: 'application',
      icon: 'dart',
      verified: true,
      url: 'https://dart.dev/',
    },

    // Development Tools
    {
      name: 'Git',
      category: 'tools',
      icon: 'git',
      verified: true,
      url: 'https://git-scm.com/',
    },
    {
      name: 'GitHub',
      category: 'tools',
      icon: 'github',
      verified: true,
      url: 'https://github.com/',
    },
    {
      name: 'Google Antigravity',
      category: 'tools',
      icon: 'antigravity',
      verified: true,
    },
    {
      name: 'Visual Studio Code',
      category: 'tools',
      icon: 'vscode',
      verified: true,
      url: 'https://code.visualstudio.com/',
    },
    {
      name: 'Android Studio',
      category: 'tools',
      icon: 'android-studio',
      verified: true,
      url: 'https://developer.android.com/studio',
    },

    // Design & Digital
    {
      name: 'UI/UX Design',
      category: 'design',
      icon: 'ui-ux',
      verified: true,
    },
    {
      name: 'Digital Marketing',
      category: 'design',
      icon: 'digital-marketing',
      verified: true,
    },
  ],
};
