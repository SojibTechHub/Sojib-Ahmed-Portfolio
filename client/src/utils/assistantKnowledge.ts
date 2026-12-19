import { FALLBACK_CERTIFICATES, FALLBACK_PROJECTS, FALLBACK_SKILLS, SERVICES_LIST } from '../data/portfolioDefaults';
import { PROFILE_INFO, RESUME_LINKS, SOCIAL_LINKS } from './constants';
import { Profile } from '../types';

export const assistantKnowledge = {
  personal: {
    name: PROFILE_INFO.name,
    assistantIdentity: 'Sojib AI',
    role: PROFILE_INFO.role,
    location: PROFILE_INFO.location,
    birthDate: PROFILE_INFO.birthDate,
    education: PROFILE_INFO.education.map((e) => `${e.degree} — ${e.institution} (${e.period}${e.gpa ? `, ${e.gpa}` : ''})`),
    availability: 'Open to Full-Time, Internship, Freelance & Remote opportunities worldwide.',
  },
  technicalSkills: {
    frontend: FALLBACK_SKILLS.filter((s) => s.category === 'frontend').map((s) => s.name),
    backend: FALLBACK_SKILLS.filter((s) => s.category === 'backend').map((s) => s.name),
    database: FALLBACK_SKILLS.filter((s) => s.category === 'database').map((s) => s.name),
    devops: FALLBACK_SKILLS.filter((s) => s.category === 'devops').map((s) => s.name),
    aiServices: FALLBACK_SKILLS.filter((s) => s.category === 'ai-services').map((s) => s.name),
  },
  projects: FALLBACK_PROJECTS,
  certificates: FALLBACK_CERTIFICATES,
  contact: {
    email: SOCIAL_LINKS.email,
    whatsapp: `${SOCIAL_LINKS.phone} (${SOCIAL_LINKS.whatsapp})`,
    phone: SOCIAL_LINKS.phone,
    github: SOCIAL_LINKS.github,
    linkedin: SOCIAL_LINKS.linkedin,
    resumeView: RESUME_LINKS.view,
    resumeDownload: RESUME_LINKS.download,
  },
};

export const assistantWelcomeMessage =
  "Hi! I'm **Sojib AI** (powered by Gemini). Ask me **anything** — about Sojib's 10 projects, 36+ skills, Resume/WhatsApp, OR any coding, React, Next.js, backend, or tech question in **English or বাংলা**!";

export function generateLocalAssistantReply(rawInput: string, liveProfile?: Profile): string {
  const q = rawInput.toLowerCase().trim();
  const isBangla = /[\u0980-\u09FF]|kemon|ki kor|tumi|amar|tomar|kothay|bhalo|vai|bhai|naki|keno/.test(q);
  const name = liveProfile?.name || assistantKnowledge.personal.name;
  const role = liveProfile?.role || assistantKnowledge.personal.role;
  const location = liveProfile?.location || assistantKnowledge.personal.location;
  const email = liveProfile?.email || SOCIAL_LINKS.email;
  const phone = liveProfile?.phone || SOCIAL_LINKS.phone;
  const whatsapp = liveProfile?.whatsapp || SOCIAL_LINKS.whatsapp;
  const github = liveProfile?.github || SOCIAL_LINKS.github;
  const linkedin = liveProfile?.linkedin || SOCIAL_LINKS.linkedin;
  const resumeView = liveProfile?.resumeViewUrl || RESUME_LINKS.view;
  const resumeDownload = liveProfile?.resumeDownloadUrl || RESUME_LINKS.download;

  if (/^(hi|hello|hey|assalamu|salam|hlw|yo|greetings|হ্যালো|হাই|সালাম)/.test(q)) {
    return isBangla
      ? `হ্যালো! আমি ${name}-এর AI অ্যাসিস্ট্যান্ট। সোজিবের প্রজেক্ট, টেক স্কিল, সার্টিফিকেট, সার্ভিস বা WhatsApp (${phone}) নিয়ে যেকোনো প্রশ্ন করতে পারেন!`
      : `Hello! I'm ${name}'s AI Assistant. Ask me about his 10 flagship projects, 36+ tech skills, verified credentials (FlyRank, Datheon, Programming Hero), services, or direct WhatsApp (${phone}).`;
  }

  if (/(who|about|sojib|introduce|bio|পরিচয়|কে তুমি|সম্পর্কে)/.test(q)) {
    return (
      `${name} is a ${role} from ${location}.\n\n` +
      `• Focus: React 19, Next.js 16, TypeScript, Node.js, MongoDB Atlas, Upstash Redis, Socket.IO, WebRTC & Gemini AI.\n` +
      `• Credentials: FlyRank Appointment, Datheon AI Internship & Programming Hero Batch 13 + Recommendation Letter.\n` +
      `• Education: ${assistantKnowledge.personal.education.join(' | ')}`
    );
  }

  if (/(skill|tech|stack|know|language|framework|পারো|স্কিল|দক্ষতা)/.test(q)) {
    return (
      `Core Tech Stack (${FALLBACK_SKILLS.length} verified skills):\n` +
      `• Frontend: ${assistantKnowledge.technicalSkills.frontend.slice(0, 6).join(', ')}\n` +
      `• Backend: ${assistantKnowledge.technicalSkills.backend.slice(0, 6).join(', ')}\n` +
      `• Databases & Auth: ${assistantKnowledge.technicalSkills.database.join(', ')}\n` +
      `• DevOps & AI: Docker, CI/CD, Vercel, Render, Gemini AI, Stripe, SSLCommerz`
    );
  }

  const matchedProject = FALLBACK_PROJECTS.find(
    (p) => q.includes(p.title.toLowerCase()) || q.includes(p.slug.replace(/-/g, ' '))
  );
  if (matchedProject) {
    return (
      `${matchedProject.title} — ${matchedProject.subtitle}\n\n` +
      `• Role: ${matchedProject.role} (${matchedProject.year})\n` +
      `• Solution: ${matchedProject.solution}\n` +
      `• Stack: ${matchedProject.techStack.join(', ')}\n` +
      `• Live: ${matchedProject.liveUrl}\n` +
      `• GitHub: ${matchedProject.githubUrl}`
    );
  }

  if (/(certificate|internship|flyrank|datheon|programming hero|recommendation|credential|সার্টিফিকেট)/.test(q)) {
    return (
      `4 Verified Credentials:\n` +
      FALLBACK_CERTIFICATES.map((c, i) => `${i + 1}. ${c.title} — ${c.issuer} (${c.credentialId})`).join('\n')
    );
  }

  if (/(service|offer|price|build|web app|সার্ভিস|কাজ করো)/.test(q)) {
    return (
      `Services Offered by ${name}:\n` +
      SERVICES_LIST.map((s) => `• ${s.title}: ${s.description}`).join('\n')
    );
  }

  if (/(project|work|portfolio|built|প্রজেক্ট|কাজ)/.test(q)) {
    return (
      `Top Flagship Projects (10 total):\n` +
      FALLBACK_PROJECTS.slice(0, 4)
        .map((p, i) => `${i + 1}. ${p.title} — ${p.subtitle}`)
        .join('\n') +
      `\n\nAlso: TypeMarket, InvestProp AI, GitHub Issue Tracker, Pet Adoption API, Job Finder API & Books Platform API.`
    );
  }

  if (/(resume|cv|download|রিজিউমি|সিভি)/.test(q)) {
    return (
      `Resume Links:\n` +
      `• View on Drive: ${resumeView}\n` +
      `• Download PDF: ${resumeDownload}`
    );
  }

  if (/(whatsapp|wp|contact|email|phone|number|call|reach|hire|নম্বর|নাম্বার|যোগাযোগ|হোয়াটসঅ্যাপ)/.test(q)) {
    return (
      `Direct Contact for ${name}:\n` +
      `• WhatsApp / Call: ${phone} (${whatsapp})\n` +
      `• Email: ${email}\n` +
      `• LinkedIn: ${linkedin}\n` +
      `• GitHub: ${github}`
    );
  }

  if (/(education|hsc|ssc|school|study|পড়াশোনা)/.test(q)) {
    return `Education:\n` + assistantKnowledge.personal.education.map((e) => `• ${e}`).join('\n');
  }

  if (/(available|freelance|job|অ্যাভেইলেবল|হায়ার)/.test(q)) {
    return `${assistantKnowledge.personal.availability}\n\nWhatsApp: ${phone} · Email: ${email}`;
  }

  return isBangla
    ? `আমি সোজিবের প্রজেক্ট (ShopX BD, FoodFlow, SkillForge, StartupForge), টেক স্কিল, FlyRank/Programming Hero সার্টিফিকেট এবং WhatsApp (${phone}) সম্পর্কে সাহায্য করতে পারি। আপনি কোন বিষয়ে জানতে চান?`
    : `I can help with Sojib's projects (ShopX BD, FoodFlow, SkillForge, StartupForge), 36+ skills, verified credentials, services, Resume link, or direct contact (${phone} / ${email}). What would you like to know?`;
}
