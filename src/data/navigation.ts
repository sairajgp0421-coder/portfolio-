import type { NavItem, SocialLinkItem } from '@/types';

export const NAV_ITEMS: readonly NavItem[] = [
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'capabilities', label: 'CAPABILITIES', href: '#capabilities' },
  { id: 'journey', label: 'JOURNEY', href: '#journey' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
] as const;

export const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/connectwithsairaj',
    external: true,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/prajapati-sairaj-77a4b0375',
    external: true,
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:sairajgp313@gmail.com',
    external: false,
  },
] as const;
