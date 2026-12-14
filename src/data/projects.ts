import type { ProjectsContent } from '@/types';

/**
 * Central configurable Projects Showcase data.
 *
 * Nullable `image`, `githubUrl`, and `liveUrl` fields are preserved as `null`
 * until actual project screenshots and verified repository/deployment URLs are added.
 */
export const PROJECTS_CONTENT: ProjectsContent = {
  heading: '02 — WORK',
  introNote:
    'Selected engineering and application builds spanning IoT safety, web commerce, and business workflow software.',
  projects: [
    {
      id: 'vijayrath',
      title: 'VijayRath Premium Delights',
      category: 'E-Commerce & Web Development',
      description:
        'A professional food e-commerce platform designed to present food products, support online shopping workflows and provide administrative management capabilities.',
      technologies: [],
      image: null,
      githubUrl: 'https://github.com/sairajgp0421-coder/VijayRath-Premium-Delight',
      liveUrl: 'https://vijay-rath-premium-delight.vercel.app/',
      featured: true,
      status: 'Assets & Links Pending',
    },
    {
      id: 'nexband',
      title: 'NEXBAND (Group Project)',
      category: 'IoT Safety & Full-Stack Development',
      description:
        'NEXBAND is a phone-independent IoT personal safety and emergency communication ecosystem designed to support emergency communication, location sharing, journey protection, device monitoring and guardian alerts.',
      technologies: [
        'ESP32-C3',
        'Flutter',
        'Dart',
        'Supabase',
        '4G LTE',
        'GNSS',
        'Google Maps',
      ],
      image: null,
      githubUrl: null,
      liveUrl: null,
      featured: true,
      status: 'In Progress',
    },
    {
      id: 'tally-shop',
      title: 'Tally Shop',
      category: 'Business Software & Application Development',
      description:
        'A business billing and management application designed around a Tally-inspired workflow.',
      technologies: [],
      image: null,
      githubUrl: 'https://github.com/sairajgp0421-coder/Tally-Shop',
      liveUrl: 'https://tally-shop-rho.vercel.app/',
      featured: true,
      status: 'Assets & Links Pending',
    },
  ],
};
