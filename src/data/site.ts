import profilePhoto from '@/assets/images/profile/prajapati-sairaj.jpg';
import type { HeroContent, SiteIdentity } from '@/types';

export const SITE_IDENTITY: SiteIdentity = {
  name: 'Sairaj Prajapati',
  titles: [
    'Information Technology Student',
    'Full-Stack Web Developer',
  ],
  introduction:
    'I build digital experiences by combining web development, creative design and practical problem-solving.',
};

export const HERO_CONTENT: HeroContent = {
  label: 'INTRODUCTION',
  heading: "Hi, I'm Sairaj Prajapati.",
  role: 'Full-Stack Web Developer.',
  location: 'Ahmedabad, Gujarat, India.',
  photo: {
    src: profilePhoto,
    alt: 'Portrait photograph of Sairaj Prajapati, Full-Stack Web Developer',
  },
  focusAreas: [
    'Information Technology Student',
    'Frontend & Backend Developer',
    'Mobile App Development',
    'Data Science',
    'IoT Development',
    'Digital Marketing',
  ],
  technologyInterests: [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Flutter',
    'Dart',
    'Firebase',
    'Supabase',
    'Git',
    'GitHub',
  ],
};
