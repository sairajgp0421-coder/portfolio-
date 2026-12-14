export type SectionId =
  | 'about'
  | 'work'
  | 'capabilities'
  | 'journey'
  | 'contact';

export interface NavItem {
  id: SectionId;
  label: string;
  href: `#${SectionId}`;
}

export type SocialPlatform = 'github' | 'linkedin' | 'email';

export interface SocialLinkItem {
  id: SocialPlatform;
  label: string;
  href: string;
  external?: boolean;
}

export interface SiteIdentity {
  name: string;
  titles: readonly string[];
  introduction: string;
}

export interface ProfilePhoto {
  src: string;
  alt: string;
}

export interface HeroContent {
  label: string;
  heading: string;
  role: string;
  location: string;
  photo: ProfilePhoto;
  focusAreas: readonly string[];
  technologyInterests: readonly string[];
}

export interface EducationEntry {
  program: string;
  semester: string;
  /** Optional institution name; display only when verified from resume data. */
  institution?: string;
  /** Optional passing/graduation year; display only when verified from resume data. */
  passingYear?: string;
}

export interface ProfileLink {
  id: 'github' | 'linkedin';
  label: string;
  url: string;
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  recipient: string;
  period: string;
  programInfo: string;
  pdfUrl: string;
}

export interface AboutContent {
  heading: string;
  location: string;
  interests: readonly string[];
  education: EducationEntry;
  certifications: readonly CertificationEntry[];
  profileLinks: readonly ProfileLink[];
}

export interface ExperienceLink {
  label: string;
  url: string;
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  summary?: string;
  responsibilities: readonly string[];
  technologies: readonly string[];
  links?: readonly ExperienceLink[];
  /** Optional context tag (e.g., "Internship", "Independent Project"). */
  categoryLabel?: string;
}

export interface ExperienceContent {
  heading: string;
  internships: readonly ExperienceEntry[];
  emptyInternshipMessage: string;
  practicalHeading: string;
  practicalNotice: string;
  practicalProjects: readonly ExperienceEntry[];
  emptyPracticalMessage: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
}

export type ProjectStatus =
  | 'Completed'
  | 'In Progress'
  | 'Assets & Links Pending';

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  description: string;
  technologies: readonly string[];
  image: ProjectImage | null;
  githubUrl: string | null;
  liveUrl: string | null;
  featured: boolean;
  status: ProjectStatus;
}

export interface ProjectsContent {
  heading: string;
  introNote: string;
  projects: readonly ProjectItem[];
}

export type SkillCategoryId =
  | 'frontend'
  | 'backend'
  | 'database'
  | 'application'
  | 'tools'
  | 'design';

export type SkillIconKey =
  | 'html'
  | 'css'
  | 'javascript'
  | 'react'
  | 'typescript'
  | 'tailwind'
  | 'firebase'
  | 'supabase'
  | 'mysql'
  | 'java'
  | 'python'
  | 'nodejs'
  | 'rest-api'
  | 'flutter'
  | 'dart'
  | 'git'
  | 'github'
  | 'vscode'
  | 'android-studio'
  | 'antigravity'
  | 'web-design'
  | 'ui-ux'
  | 'digital-marketing';

export interface SkillItem {
  name: string;
  category: SkillCategoryId;
  icon: SkillIconKey;
  verified: boolean;
  url?: string;
}

export interface SkillCategoryMeta {
  id: SkillCategoryId;
  label: string;
}

export interface SkillsContent {
  heading: string;
  introNote: string;
  categories: readonly SkillCategoryMeta[];
  skills: readonly SkillItem[];
}

export interface ContactContent {
  heading: string;
  intro: string;
  supportingText: string;
  name: string;
  email: string;
  location: string;
  githubUrl: string;
  linkedinUrl: string;
}
