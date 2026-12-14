import ibmSkillsBuildPdf from '@/assets/certificates/prajapati-sairaj-ibm-skillsbuild-certificate.pdf';
import type { AboutContent } from '@/types';

/**
 * Central configurable profile data for the About section.
 * Optional institution and passingYear fields on `education` are intentionally
 * omitted unless verified from resume documentation.
 */
export const ABOUT_PROFILE: AboutContent = {
  heading: '01 — ABOUT',
  location: 'Ahmedabad, Gujarat, India',
  interests: [
    'Frontend & Backend Development',
    'Mobile App Development',
    'Data Science',
    'IoT Development',
    'Digital Marketing',
  ],
  education: {
    program: 'Diploma in Information Technology',
    semester: 'Semester 6',
    institution: undefined,
    passingYear: undefined,
  },
  certifications: [
    {
      id: 'bharatcares-ibm-ai-data-science',
      title: 'Certificate of Training — AI Data Science & Agentic Systems',
      issuer: 'BharatCares (by SMEC Trust) in collaboration with IBM',
      recipient: 'Sairaj Prajapati',
      period: '15th June 2026 – 30th June 2026 (2 Weeks)',
      programInfo:
        'Skill Based Training in AI Data Science & Agentic Systems.',
      pdfUrl: ibmSkillsBuildPdf,
    },
  ],
  profileLinks: [
    {
      id: 'github',
      label: 'GitHub',
      url: 'https://github.com/connectwithsairaj',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/prajapati-sairaj-77a4b0375',
    },
  ],
};
