import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Cloud, Code2, Cpu, Database, Server, Wrench, type LucideIcon } from 'lucide-react';
import { getSkills } from '../../api/skillsApi';
import { FALLBACK_SKILLS } from '../../data/portfolioDefaults';
import { Skill } from '../../types';
import { Container } from '../ui/Container';
import { cn } from '../../utils/helpers';

const devicon = (path: string) =>
  `https://raw.githubusercontent.com/devicons/devicon/master/icons/${path}`;

const simpleIcon = (slug: string) =>
  `https://cdn.jsdelivr.net/npm/simple-icons@13/icons/${slug}.svg`;

type CategoryKey = 'frontend' | 'backend' | 'database' | 'devops' | 'ai-services' | 'tools';
type SkillLevel = 'Expert' | 'Advanced' | 'Intermediate';

const categoryMeta: Record<
  CategoryKey,
  { title: string; description: string; level: SkillLevel; icon: LucideIcon }
> = {
  frontend: {
    title: 'Frontend',
    description: 'React 19, Next.js 15/16, TypeScript, Tailwind CSS v4 & motion systems.',
    level: 'Expert',
    icon: Code2,
  },
  backend: {
    title: 'Backend & APIs',
    description: 'Node.js, Express, Socket.IO telemetry, WebRTC video pipelines & Redis caching.',
    level: 'Advanced',
    icon: Server,
  },
  database: {
    title: 'Database & Auth',
    description: 'MongoDB Atlas aggregations, PostgreSQL, JWT, Better Auth & multi-portal RBAC.',
    level: 'Advanced',
    icon: Database,
  },
  devops: {
    title: 'DevOps & Cloud',
    description: 'Docker containers, GitHub Actions CI/CD, Vercel, Render, Postman & Linux.',
    level: 'Advanced',
    icon: Cloud,
  },
  'ai-services': {
    title: 'AI & Services',
    description: 'Google Gemini AI pipelines, Stripe, SSLCommerz local gateways & Leaflet GIS.',
    level: 'Advanced',
    icon: Cpu,
  },
  tools: {
    title: 'Developer Tools',
    description: 'APIs, version control, testing suites, and UI/UX workflows.',
    level: 'Advanced',
    icon: Wrench,
  },
};

const levelStyles: Record<SkillLevel, string> = {
  Expert: 'text-sky-300',
  Advanced: 'text-sky-300',
  Intermediate: 'text-amber-300',
};

const iconLookup: Record<string, { iconUrl: string; invertOnDark?: boolean }> = {
  react: { iconUrl: devicon('react/react-original.svg') },
  nextjs: { iconUrl: devicon('nextjs/nextjs-original.svg'), invertOnDark: true },
  typescript: { iconUrl: devicon('typescript/typescript-original.svg') },
  javascript: { iconUrl: devicon('javascript/javascript-original.svg') },
  tailwind: { iconUrl: devicon('tailwindcss/tailwindcss-original.svg') },
  reactquery: { iconUrl: simpleIcon('reactquery') },
  framer: { iconUrl: simpleIcon('framer'), invertOnDark: true },
  redux: { iconUrl: devicon('redux/redux-original.svg') },
  html: { iconUrl: devicon('html5/html5-original.svg') },
  vite: { iconUrl: devicon('vitejs/vitejs-original.svg') },
  nodejs: { iconUrl: devicon('nodejs/nodejs-original.svg') },
  node: { iconUrl: devicon('nodejs/nodejs-original.svg') },
  express: { iconUrl: devicon('express/express-original.svg'), invertOnDark: true },
  socketio: { iconUrl: devicon('socketio/socketio-original.svg'), invertOnDark: true },
  webrtc: { iconUrl: simpleIcon('webrtc') },
  redis: { iconUrl: devicon('redis/redis-original.svg') },
  mongodb: { iconUrl: devicon('mongodb/mongodb-original.svg') },
  postgresql: { iconUrl: devicon('postgresql/postgresql-original.svg') },
  firebase: { iconUrl: devicon('firebase/firebase-original.svg') },
  docker: { iconUrl: devicon('docker/docker-original.svg') },
  git: { iconUrl: devicon('git/git-original.svg') },
  githubactions: { iconUrl: devicon('githubactions/githubactions-original.svg') },
  vercel: { iconUrl: devicon('vercel/vercel-original.svg'), invertOnDark: true },
  postman: { iconUrl: devicon('postman/postman-original.svg') },
  linux: { iconUrl: devicon('linux/linux-original.svg') },
  gemini: { iconUrl: simpleIcon('googlegemini') },
  stripe: { iconUrl: simpleIcon('stripe') },
  leaflet: { iconUrl: simpleIcon('leaflet') },
  graphql: { iconUrl: devicon('graphql/graphql-plain.svg') },
  figma: { iconUrl: devicon('figma/figma-original.svg') },
};

function resolveSkillIcon(skill: Skill) {
  const iconKey = (skill.iconName || '').toLowerCase();
  if (iconLookup[iconKey]) return iconLookup[iconKey];
  const lower = skill.name.toLowerCase();
  for (const [k, v] of Object.entries(iconLookup)) {
    if (lower.includes(k)) return v;
  }
  return undefined;
}

function TechBadge({ skill }: { skill: Skill }) {
  const match = resolveSkillIcon(skill);
  const titleText = [skill.description, skill.repoProof ? `Proof: ${skill.repoProof}` : '']
    .filter(Boolean)
    .join(' · ');

  return (
    <span
      title={titleText}
      className="inline-flex max-w-full items-center gap-2 rounded-md border border-border/60 bg-surface-elevated/40 px-2.5 py-1.5 text-xs sm:text-sm font-medium text-primary/90 transition-colors hover:border-accent/35 hover:bg-surface-elevated/75"
    >
      {match ? (
        <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center">
          <img
            src={match.iconUrl}
            alt=""
            aria-hidden="true"
            className={cn('h-full w-full object-contain', match.invertOnDark && 'invert')}
            loading="lazy"
          />
        </span>
      ) : (
        <span className="flex h-4 w-4 sm:h-5 sm:w-5 shrink-0 items-center justify-center text-accent">
          <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      )}
      <span className="break-words sm:whitespace-nowrap">{skill.name}</span>
    </span>
  );
}

export const Skills = () => {
  const { data } = useQuery({ queryKey: ['skills'], queryFn: getSkills, staleTime: 300000, retry: 0 });
  const [activeTab, setActiveTab] = useState<string>('all');

  const apiSkills: Skill[] = data?.data?.skills || [];
  const activeSkills = apiSkills.length > 0 ? apiSkills : FALLBACK_SKILLS;

  const categories = useMemo(() => {
    const keys: CategoryKey[] = ['frontend', 'backend', 'database', 'devops', 'ai-services', 'tools'];

    return keys
      .map((key) => {
        const meta = categoryMeta[key];
        const items = activeSkills
          .filter((s) => s.category === key)
          .sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        return { key, ...meta, skills: items };
      })
      .filter((c) => c.skills.length > 0);
  }, [activeSkills]);

  const visibleCategories =
    activeTab === 'all' ? categories : categories.filter((c) => c.key === activeTab);

  return (
    <section
      id="skills"
      className="relative scroll-mt-20 overflow-hidden border-t border-border/60 py-16 sm:py-20"
    >
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-70" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(56,189,248,0.08),transparent_70%)]"
      />

      <Container size="lg" className="relative">
        <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl">
              Skills &amp; Tech Stack
            </h2>
            <div className="mt-3 h-1 w-20 rounded-full bg-accent" />
            <p className="mt-5 text-base leading-relaxed text-secondary sm:text-lg">
              {activeSkills.length} production technologies across Frontend, Backend &amp; APIs, Database &amp; Auth, DevOps &amp; Cloud, and AI &amp; Services.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveTab('all')}
              className={cn(
                'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                activeTab === 'all'
                  ? 'border-accent/40 bg-accent-subtle text-accent'
                  : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
              )}
            >
              All ({activeSkills.length})
            </button>
            {categories.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setActiveTab(c.key)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  activeTab === c.key
                    ? 'border-accent/40 bg-accent-subtle text-accent'
                    : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
                )}
              >
                {c.title} ({c.skills.length})
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {visibleCategories.map((category) => {
            const Icon = category.icon;
            return (
              <article
                key={category.key}
                className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border/60 bg-gradient-to-br from-surface/95 via-surface/75 to-surface-muted/45 p-6 shadow-sm transition-colors duration-300 hover:border-accent/25"
              >
                <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 [background:radial-gradient(420px_circle_at_18%_0%,rgb(var(--accent)/0.07),transparent_62%)]" />

                <div className="relative flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-accent/30 bg-accent-subtle/30 text-accent shadow-glow">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </div>

                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                      <h3 className="text-lg font-semibold tracking-tight text-primary">
                        {category.title}
                      </h3>
                      <span className={cn('text-sm font-medium', levelStyles[category.level])}>
                        ({category.level})
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-secondary">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="relative mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <TechBadge key={skill._id || skill.name} skill={skill} />
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
};
