import type { CertificationEntry } from '@/types';
import { ABOUT_PROFILE } from '@/data/profile';

export type JourneyTimelineEntry =
  | {
      kind: 'education';
      id: string;
      badgeLabel: string;
      title: string;
      institution: string;
      location?: string;
      duration?: string;
    }
  | {
      kind: 'certification';
      id: string;
      badgeLabel: string;
      certificate: CertificationEntry;
    };

export interface MyJourneyContent {
  heading: string;
  title: string;
  subtitle: string;
  entries: readonly JourneyTimelineEntry[];
}

const verifiedCertifications: JourneyTimelineEntry[] =
  ABOUT_PROFILE.certifications.map((certificate) => ({
    kind: 'certification',
    id: certificate.id,
    badgeLabel: 'Training & Certification',
    certificate,
  }));

/**
 * Unified My Journey timeline combining verified education milestones
 * and verified training certifications without semester data or invented grades.
 */
export const MY_JOURNEY_CONTENT: MyJourneyContent = {
  heading: '04 — JOURNEY',
  title: 'My Journey',
  subtitle:
    'Every step of learning, building and growing has shaped my journey as a developer.',
  entries: [
    {
      kind: 'education',
      id: 'tenth-standard',
      badgeLabel: 'Education',
      title: '10th Standard',
      institution: 'Gyanjyot Vidhyavihar H.S. School',
      location: 'Chandlodia, Ahmedabad, Gujarat.',
    },
    {
      kind: 'education',
      id: 'diploma-it',
      badgeLabel: 'Education',
      title: 'Diploma in Information Technology',
      institution: 'R.C. Technical Institute, Ahmedabad',
      duration: '2024 – 2027',
    },
    ...verifiedCertifications,
  ],
};
