export interface Project {
  _id: string;
  title: string;
  slug: string;
  subtitle?: string;
  description: string;
  longDescription: string;
  problem?: string;
  solution?: string;
  role?: string;
  year?: string;
  techStack: string[];
  features?: string[];
  thumbnail: string;
  image?: string;
  images: string[];
  liveUrl: string;
  githubUrl: string;
  docsUrl?: string;
  caseStudyUrl: string;
  credentials?: { user?: string; admin?: string };
  color?: string;
  accentColor?: string;
  category: string;
  featured: boolean;
  visible: boolean;
  order: number;
  createdAt: string;
  challenges?: string;
  improvements?: string;
}

export interface Skill {
  _id: string;
  name: string;
  iconName: string;
  category: 'frontend' | 'backend' | 'database' | 'devops' | 'ai-services' | 'tools';
  description?: string;
  experienceLevel?: string;
  repoProof?: string;
  color?: string;
  proficiency: number;
  yearsExp: number;
  order: number;
}

export interface Experience {
  _id: string;
  type: 'work' | 'education' | 'certification' | 'milestone';
  title: string;
  subtitle?: string;
  company: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
  gpa?: string;
  board?: string;
  group?: string;
  coursework?: string[];
  skills?: string[];
  highlight?: boolean;
  order?: number;
}

export interface Certificate {
  _id?: string;
  id?: string;
  customId?: string;
  title: string;
  issuer: string;
  issuerLogo: string;
  badgeText: string;
  date: string;
  duration: string;
  skills: string[];
  verifyUrl: string;
  downloadUrl?: string;
  credentialId: string;
  color: string;
  image?: string;
  featured?: boolean;
  category: 'internship' | 'ph-certification';
  sectorLabel?: string;
  order?: number;
}

export interface Testimonial {
  _id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  review: string;
  visible: boolean;
  order: number;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  coverImage: string;
  category: string;
  tags: string[];
  published: boolean;
  readTime: number;
  author: string;
  createdAt: string;
}

export interface Message {
  _id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  budget: string;
  read: boolean;
  createdAt: string;
}

export interface ProfileStat {
  label: string;
  value: string;
}

export interface ProfileMilestone {
  id?: string;
  phase: string;
  period: string;
  title: string;
  description: string;
}

export interface SectionVisibility {
  trustBar: boolean;
  about: boolean;
  skills: boolean;
  education: boolean;
  certificates: boolean;
  projects: boolean;
  services: boolean;
  github: boolean;
  blog: boolean;
  testimonials: boolean;
  resume: boolean;
  contact: boolean;
  finalCta: boolean;
  aiAssistant: boolean;
}

export interface Profile {
  _id?: string;
  name: string;
  wordmark: string;
  role: string;
  roles: string[];
  heroBadge: string;
  heroTagline?: string;
  bio: string;
  location: string;
  availability: boolean;
  photo: string;
  email: string;
  phone: string;
  whatsapp: string;
  github: string;
  linkedin: string;
  twitter: string;
  discord: string;
  fiverr: string;
  resumeViewUrl: string;
  resumeDownloadUrl: string;
  cvUrl?: string;
  birthDate: string;
  aboutHeadline: string;
  aboutHeadlineAccent: string;
  aboutIntro: string;
  codingJourney: string;
  earlyLearnings: string[];
  backgroundStory: string;
  interests: string;
  whatDrivesMe: string;
  highlights: string[];
  languages: string[];
  stats: ProfileStat[];
  milestones: ProfileMilestone[];
  sectionVisibility: SectionVisibility;
}

export interface AdminStats {
  totalProjects: number;
  unreadMessages: number;
  totalBlogPosts: number;
  totalSkills: number;
  totalCertificates?: number;
  totalExperience?: number;
  totalTestimonials?: number;
}
