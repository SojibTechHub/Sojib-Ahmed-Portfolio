import { useQuery } from '@tanstack/react-query';
import api from '../api/axiosInstance';
import { Profile } from '../types';
import { PROFILE_INFO, RESUME_LINKS, ROLES, SOCIAL_LINKS } from '../utils/constants';

export const DEFAULT_PROFILE: Profile = {
  name: PROFILE_INFO.name,
  wordmark: PROFILE_INFO.wordmark,
  role: PROFILE_INFO.role,
  roles: ROLES,
  heroBadge: 'Open to Full-Time, Internship & Freelance',
  heroTagline: 'Building Scalable, Real-World Web Applications.',
  bio: PROFILE_INFO.intro,
  location: PROFILE_INFO.location,
  availability: true,
  photo: PROFILE_INFO.photo,
  email: SOCIAL_LINKS.email,
  phone: SOCIAL_LINKS.phone,
  whatsapp: SOCIAL_LINKS.whatsapp,
  birthDate: PROFILE_INFO.birthDate,
  github: SOCIAL_LINKS.github,
  linkedin: SOCIAL_LINKS.linkedin,
  twitter: '',
  discord: '',
  fiverr: '',
  resumeViewUrl: RESUME_LINKS.view,
  resumeDownloadUrl: RESUME_LINKS.download,
  cvUrl: RESUME_LINKS.download,
  aboutHeadline: 'Driven by logic,',
  aboutHeadlineAccent: 'balanced by creativity.',
  aboutIntro:
    "I'm Sojib Ahmed, a Full-Stack Developer specialized in enterprise MERN & Next.js architectures, real-time WebSockets, and scalable cloud systems. I build high-performance production systems with hands-on experience in React, Next.js, Node.js, TypeScript, REST APIs, authentication, databases, real-time applications, AI integrations, and deployment.",
  codingJourney:
    'I enjoy turning ideas into practical, scalable, and user-focused applications while continuously improving my problem-solving and software engineering skills.\n\nFrom building enterprise multi-vendor logistics platforms like ShopX BD and FoodFlow with Upstash Redis, Socket.IO, and Gemini AI pipelines to shipping full-stack SaaS and REST engines, every system is engineered for real users and production reliability.',
  earlyLearnings: [
    'I build for real users, not just to complete tasks',
    'Clean, documented, maintainable code is non-negotiable',
    'I stay current with the latest web technologies & best practices',
    'I communicate proactively and meet deadlines consistently',
  ],
  backgroundStory:
    'Based in Rangpur, Bangladesh, pursuing Higher Secondary Certificate (HSC, Science Group) following SSC (Science, GPA 4.50/5.00) from Rowmari High School, alongside completing Programming Hero Batch 13 and engineering roles at FlyRank and Datheon AI Systems.',
  interests:
    'Exploring real-time WebRTC video architectures, distributed Redis caching, Google Gemini AI agent workflows, and building clean developer tooling in open source.',
  whatDrivesMe:
    "Commitment to real-world impact. I don't build for demos — I build for users and production. Every line of code prioritizes clarity, speed, security, and delightful UX.",
  highlights: [
    '10+ Flagship & Production Full-Stack, Frontend & REST API Systems',
    '36+ Production Technologies across React 19, Next.js 16, Node.js & AI',
    'Verified Appointment & Internship Records (FlyRank & Datheon AI Systems)',
    'Programming Hero Batch 13 Graduate & Executive Recommendation (FoodFlow)',
    'Real-Time Engineering: Socket.IO, WebRTC, Upstash Redis, Leaflet GIS & Stripe/SSLCommerz',
    'Open to Full-Time, Internship, Freelance & Remote Opportunities',
  ],
  languages: ['Bengali (Native)', 'English (Professional working)'],
  stats: [
    { label: 'Flagship Projects', value: '10+' },
    { label: 'Tech Stack', value: '36+' },
    { label: 'Credentials', value: '4' },
    { label: 'Client Delivery', value: '100%' },
  ],
  milestones: PROFILE_INFO.milestones,
  sectionVisibility: {
    trustBar: true,
    about: true,
    skills: true,
    education: false,
    certificates: true,
    projects: true,
    services: true,
    github: false,
    blog: false,
    testimonials: false,
    resume: true,
    contact: true,
    finalCta: true,
    aiAssistant: true,
  },
};

export function useProfile() {
  const query = useQuery({
    queryKey: ['profile'],
    queryFn: () => api.get('/profile').then((r) => r.data),
    staleTime: 300000,
    retry: 0,
  });

  const raw = query.data?.data as Partial<Profile> | undefined;

  const profile: Profile = {
    ...DEFAULT_PROFILE,
    ...(raw || {}),
    roles: raw?.roles?.length ? raw.roles : DEFAULT_PROFILE.roles,
    highlights: raw?.highlights?.length ? raw.highlights : DEFAULT_PROFILE.highlights,
    earlyLearnings: raw?.earlyLearnings?.length ? raw.earlyLearnings : DEFAULT_PROFILE.earlyLearnings,
    languages: raw?.languages?.length ? raw.languages : DEFAULT_PROFILE.languages,
    stats: raw?.stats?.length ? raw.stats : DEFAULT_PROFILE.stats,
    milestones: raw?.milestones?.length ? raw.milestones : DEFAULT_PROFILE.milestones,
    sectionVisibility: {
      ...DEFAULT_PROFILE.sectionVisibility,
      ...(raw?.sectionVisibility || {}),
    },
    photo: raw?.photo?.trim() ? raw.photo : DEFAULT_PROFILE.photo,
    whatsapp: raw?.whatsapp?.trim() ? raw.whatsapp : DEFAULT_PROFILE.whatsapp,
    resumeViewUrl: raw?.resumeViewUrl?.trim() ? raw.resumeViewUrl : DEFAULT_PROFILE.resumeViewUrl,
    resumeDownloadUrl: raw?.resumeDownloadUrl?.trim()
      ? raw.resumeDownloadUrl
      : raw?.cvUrl?.trim()
      ? raw.cvUrl
      : DEFAULT_PROFILE.resumeDownloadUrl,
  };

  return { ...query, profile };
}
