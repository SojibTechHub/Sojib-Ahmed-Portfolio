import mongoose from 'mongoose';

const statSchema = new mongoose.Schema({
  label: { type: String, required: true },
  value: { type: String, required: true },
}, { _id: false });

const milestoneSchema = new mongoose.Schema({
  id: { type: String, default: '' },
  phase: { type: String, required: true },
  period: { type: String, required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
}, { _id: false });

const profileSchema = new mongoose.Schema({
  name: { type: String, default: 'Sojib Ahmed' },
  wordmark: { type: String, default: 'sojib ahmed' },
  role: { type: String, default: 'Full Stack Developer' },
  roles: {
    type: [String],
    default: [
      'Full Stack Developer',
      'MERN & Next.js Engineer',
      'TypeScript & AI Specialist',
      'System Architect',
    ],
  },
  heroBadge: { type: String, default: 'Open to Full-Time, Internship & Freelance' },
  heroTagline: { type: String, default: 'Building Scalable, Real-World Web Applications.' },
  bio: {
    type: String,
    default:
      'Full Stack Developer specializing in React, Next.js, TypeScript, Node.js, and modern web technologies. I build fast, secure, scalable, and user-focused web applications.',
  },
  location: { type: String, default: 'Rangpur, Bangladesh' },
  availability: { type: Boolean, default: true },
  photo: { type: String, default: '/images/hero.jpg' },
  email: { type: String, default: 'sojibahmedshorif998@gmail.com' },
  phone: { type: String, default: '+880 1942791004' },
  whatsapp: { type: String, default: 'https://wa.me/8801942791004' },
  birthDate: { type: String, default: 'July 7, 2008' },
  github: { type: String, default: 'https://github.com/SojibTechHub' },
  linkedin: { type: String, default: 'https://www.linkedin.com/in/sojib-ahmed-shorif' },
  twitter: { type: String, default: '' },
  discord: { type: String, default: '' },
  fiverr: { type: String, default: '' },
  resumeViewUrl: {
    type: String,
    default: 'https://drive.google.com/file/d/1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m/view?usp=sharing',
  },
  resumeDownloadUrl: {
    type: String,
    default: 'https://drive.google.com/uc?export=download&id=1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m',
  },
  cvUrl: {
    type: String,
    default: 'https://drive.google.com/uc?export=download&id=1mItKHLO9tA9iHIrT9Ho5qIeAHUC04m_m',
  },
  aboutHeadline: { type: String, default: 'Driven by logic,' },
  aboutHeadlineAccent: { type: String, default: 'balanced by creativity.' },
  aboutIntro: {
    type: String,
    default:
      "I'm Sojib Ahmed, a Full-Stack Developer specialized in enterprise MERN & Next.js architectures, real-time WebSockets, and scalable cloud systems. I build high-performance production systems with hands-on experience in React, Next.js, Node.js, TypeScript, REST APIs, authentication, databases, real-time applications, AI integrations, and deployment.",
  },
  codingJourney: {
    type: String,
    default:
      'I enjoy turning ideas into practical, scalable, and user-focused applications while continuously improving my problem-solving and software engineering skills.\n\nFrom building enterprise multi-vendor logistics platforms like ShopX BD and FoodFlow with Upstash Redis, Socket.IO, and Gemini AI pipelines to shipping full-stack SaaS and REST engines, every system is engineered for real users and production reliability.',
  },
  earlyLearnings: {
    type: [String],
    default: [
      'I build for real users, not just to complete tasks',
      'Clean, documented, maintainable code is non-negotiable',
      'I stay current with the latest web technologies & best practices',
      'I communicate proactively and meet deadlines consistently',
    ],
  },
  backgroundStory: {
    type: String,
    default:
      'Based in Rangpur, Bangladesh, pursuing Higher Secondary Certificate (HSC, Science Group) following SSC (Science, GPA 4.50/5.00) from Rowmari High School, alongside completing Programming Hero Batch 13 and engineering roles at FlyRank and Datheon AI Systems.',
  },
  interests: {
    type: String,
    default:
      'Exploring real-time WebRTC video architectures, distributed Redis caching, Google Gemini AI agent workflows, and building clean developer tooling in open source.',
  },
  whatDrivesMe: {
    type: String,
    default:
      "Commitment to real-world impact. I don't build for demos — I build for users and production. Every line of code prioritizes clarity, speed, security, and delightful UX.",
  },
  highlights: {
    type: [String],
    default: [
      '10+ Flagship & Production Full-Stack, Frontend & REST API Systems',
      '36+ Production Technologies across React 19, Next.js 16, Node.js & AI',
      'Verified Appointment & Internship Records (FlyRank & Datheon AI Systems)',
      'Programming Hero Batch 13 Graduate & Executive Recommendation (FoodFlow)',
      'Real-Time Engineering: Socket.IO, WebRTC, Upstash Redis, Leaflet GIS & Stripe/SSLCommerz',
      'Open to Full-Time, Internship, Freelance & Remote Opportunities',
    ],
  },
  languages: {
    type: [String],
    default: ['Bengali (Native)', 'English (Professional working)'],
  },
  stats: {
    type: [statSchema],
    default: [
      { label: 'Flagship Projects', value: '10+' },
      { label: 'Tech Stack', value: '36+' },
      { label: 'Credentials', value: '4' },
      { label: 'Client Delivery', value: '100%' },
    ],
  },
  milestones: {
    type: [milestoneSchema],
    default: [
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
  },
  sectionVisibility: {
    trustBar: { type: Boolean, default: true },
    about: { type: Boolean, default: true },
    skills: { type: Boolean, default: true },
    education: { type: Boolean, default: false },
    certificates: { type: Boolean, default: true },
    projects: { type: Boolean, default: true },
    services: { type: Boolean, default: true },
    github: { type: Boolean, default: false },
    blog: { type: Boolean, default: false },
    testimonials: { type: Boolean, default: false },
    resume: { type: Boolean, default: true },
    contact: { type: Boolean, default: true },
    finalCta: { type: Boolean, default: true },
    aiAssistant: { type: Boolean, default: true },
  },
}, { timestamps: true });

export default mongoose.model('Profile', profileSchema);
