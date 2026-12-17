import { FALLBACK_BLOGS as DEFAULTS_BLOGS } from '../data/portfolioDefaults';

export const NAV_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
];

export const STATS = [
  { label: 'Flagship Projects', value: 10, suffix: '+' },
  { label: 'Technologies', value: 36, suffix: '+' },
  { label: 'Credentials', value: 4, suffix: '' },
  { label: 'Delivery', value: 100, suffix: '%' },
];

export const ROLES = [
  'Full Stack Developer',
  'MERN & Next.js Engineer',
  'TypeScript & AI Specialist',
  'System Architect',
];

export const BUDGET_OPTIONS = [
  'Under $500',
  '$500 - $2k',
  '$2k - $5k',
  '$5k+',
];

export const categories = ['all', 'full-stack', 'frontend', 'backend', 'fullstack', 'api', 'opensource'];

export const skillCategories = ['frontend', 'backend', 'database', 'devops', 'ai-services', 'tools'] as const;

export const SOCIAL_LINKS = {
  github: 'https://github.com/SojibTechHub',
  linkedin: 'https://www.linkedin.com/in/sojib-ahmed-shorif',
  email: 'sojibahmedshorif998@gmail.com',
  phone: '+880 1942791004',
  whatsapp: 'https://wa.me/8801942791004',
};

export const RESUME_LINKS = {
  view: 'https://drive.google.com/file/d/1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m/view?usp=sharing',
  download: 'https://drive.google.com/uc?export=download&id=1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m',
  localPdf: '/resume.pdf',
};

export const PROFILE_INFO = {
  name: 'Sojib Ahmed',
  shortName: 'Sojib',
  wordmark: 'sojib ahmed',
  role: 'Full Stack Developer',
  location: 'Rangpur, Bangladesh',
  birthDate: 'July 7, 2008',
  photo: '/images/hero.jpg',
  intro:
    'Full Stack Developer specializing in React, Next.js, TypeScript, Node.js, and modern web technologies. I build fast, secure, scalable, and user-focused web applications.',
  milestones: [
    {
      id: 'foundations',
      phase: 'Academic & Web Roots',
      period: '2025 – Jan 2026',
      title: 'SSC Science (GPA 4.50) & Web Development Foundations',
      description:
        'Completed SSC from Rowmari High School (GPA 4.50 / 5.00) and mastered HTML5, CSS3, modern JavaScript (ES6+), and responsive UI design.',
    },
    {
      id: 'react-next',
      phase: 'Frontend & State',
      period: 'Feb 2026 – Apr 2026',
      title: 'React 19, Next.js 15/16 & TypeScript Systems',
      description:
        'Engineered strictly typed interfaces like TypeMarket, InvestProp AI, and GitHub Issue Tracker with TanStack Query, Framer Motion, and Tailwind CSS v4.',
    },
    {
      id: 'backend-architecture',
      phase: 'Backend & Databases',
      period: 'May 2026 – Jul 2026',
      title: 'Node.js, Express, MongoDB Atlas, Redis & Real-Time APIs',
      description:
        'Built high-concurrency APIs (Pet Adoption, Job Finder, Books Platform) and real-time multi-role logistics systems with JWT, Better Auth, Socket.IO, and Upstash Redis.',
    },
    {
      id: 'enterprise-ai',
      phase: 'Enterprise & AI',
      period: 'Aug 2026 – Present',
      title: 'ShopX BD, FoodFlow, SkillForge, StartupForge & Industry Roles',
      description:
        'Shipped flagship AI & WebRTC platforms, earned Programming Hero Recommendation & Batch 13 Excellence, and verified records with FlyRank and Datheon AI Systems.',
    },
  ],
  education: [
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC)',
      institution: '2nd Year Running',
      board: 'Science Group',
      period: '2025 – Present',
      group: 'Science',
      gpa: '',
      description:
        'Currently pursuing HSC with a focus on science subjects, building a strong analytical and problem-solving foundation.',
      coursework: ['Higher Mathematics', 'Physics', 'Chemistry', 'ICT & Computing'],
    },
    {
      id: 'ssc',
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Rowmari High School',
      board: 'Dinajpur Education Board',
      period: '2025',
      group: 'Science',
      gpa: 'GPA: 4.50 / 5.00',
      description:
        'Completed SSC with strong academic standing in science, mastering core mathematical and logical foundations.',
      coursework: ['Mathematics', 'Physics', 'Chemistry', 'Computer Basics & Web Design'],
    },
  ],
};

export const FALLBACK_BLOGS = DEFAULTS_BLOGS;
