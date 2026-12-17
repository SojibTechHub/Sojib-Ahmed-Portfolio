import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Compass,
  Sparkles,
  Code2,
  GraduationCap,
  Download,
  MapPin,
  Brain,
  Heart,
  Rocket,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
} from 'lucide-react';
import { Container } from '../ui/Container';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { useProfile } from '../../hooks/useProfile';
import { scrollToSection } from '../../utils/helpers';

const traits = [
  {
    icon: Code2,
    title: 'Who I Am',
    desc: 'A dedicated Full Stack Developer from Rangpur, Bangladesh with a passion for building products that matter.',
  },
  {
    icon: Brain,
    title: 'How I Think',
    desc: 'I approach problems systematically — breaking complex challenges into clean, maintainable solutions.',
  },
  {
    icon: Heart,
    title: 'Why I Care',
    desc: 'I believe great software is about the people using it. UX is never an afterthought in my work.',
  },
  {
    icon: Rocket,
    title: 'What Drives Me',
    desc: "Commitment to real-world impact. I don't build for demos — I build for users and production.",
  },
];

export const About = () => {
  const { profile } = useProfile();
  const [imgError, setImgError] = useState(false);
  const scrollTo = (id: string) => scrollToSection(id);
  const featuredMilestones = (profile.milestones || []).slice(0, 4);

  return (
    <section id="about" className="scroll-mt-20 py-20 sm:py-24 border-t border-border/60">
      <Container size="lg">
        <div className="mb-12 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest text-accent bg-accent-subtle border border-accent/20 mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>About Me</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-primary leading-tight">
            {profile.aboutHeadline}{' '}
            <span className="text-accent">{profile.aboutHeadlineAccent}</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-secondary leading-relaxed">
            {profile.role} · {profile.location}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Portrait + Direct Links + Quick Info (From Live Repo) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative max-w-sm">
              <div className="relative overflow-hidden rounded-2xl border border-accent/30 bg-surface shadow-glow aspect-[4/4.3]">
                {!imgError ? (
                  <img
                    src={profile.photo}
                    alt={`${profile.name} - Full Stack Developer`}
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-surface-muted text-4xl font-bold text-accent">
                    {profile.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-background/90 to-transparent" />
                <div className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full border border-accent/40 bg-background/85 px-3 py-1 text-xs font-mono text-accent backdrop-blur-sm">
                  <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                  <span>{profile.availability ? 'Available for Hire' : 'Ongoing Projects'}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5 max-w-sm">
              {profile.github && (
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-2 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <Github className="w-3.5 h-3.5 text-accent" />
                  <span>GitHub</span>
                </a>
              )}
              {profile.linkedin && (
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-2 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-accent" />
                  <span>LinkedIn</span>
                </a>
              )}
              {profile.whatsapp && (
                <a
                  href={profile.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-2 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <WhatsAppIcon className="w-3.5 h-3.5 text-accent" />
                  <span>WhatsApp</span>
                </a>
              )}
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-surface/80 px-3 py-2 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-accent" />
                  <span>Email</span>
                </a>
              )}
            </div>

            <div className="space-y-2.5 max-w-sm">
              {[
                { icon: MapPin, label: 'Location', value: profile.location },
                { icon: Code2, label: 'Core Specialization', value: profile.role },
                { icon: Rocket, label: 'Architecture', value: 'Production MERN & Next.js Systems' },
                { icon: CheckCircle2, label: 'Status', value: profile.availability ? 'Available for Hire' : 'Busy' },
              ].map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="flex items-center gap-3 rounded-xl border border-border bg-surface/70 px-3.5 py-2.5"
                >
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-subtle text-accent">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono text-secondary-muted">{label}</p>
                    <p className="text-xs sm:text-sm font-semibold text-primary truncate">{value}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a
                href={profile.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-accent-solid px-4 text-sm font-medium text-accent-text shadow-glow transition-all duration-200 hover:bg-accent-solid-hover"
              >
                <Download className="w-4 h-4" />
                <span>Download Resume</span>
              </a>

              <button
                type="button"
                onClick={() => scrollTo('projects')}
                className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:text-accent transition-colors"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right: Intro, Traits, Highlights & Milestones */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3 text-sm sm:text-base text-secondary leading-relaxed">
              <p>{profile.aboutIntro}</p>
              {profile.codingJourney.split('\n\n').slice(0, 1).map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {traits.map(({ icon: Icon, title, desc }) => (
                <div
                  key={title}
                  className="rounded-xl border border-border bg-surface/85 p-5 hover:border-accent/40 transition-colors"
                >
                  <div className="mb-2.5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-accent-subtle text-accent border border-accent/20">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-primary mb-1">{title}</h3>
                  <p className="text-xs text-secondary leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>

            <div className="relative p-6 sm:p-7 rounded-2xl border border-border bg-surface shadow-glow space-y-6">
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-accent">
                    <BookOpen className="w-4 h-4" />
                    <span className="text-xs font-mono uppercase tracking-widest">
                      Growth &amp; Progress
                    </span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-primary">
                    Learning Milestones
                  </h3>
                </div>
                <div className="hidden sm:flex items-center justify-center w-10 h-10 rounded-xl bg-accent-subtle text-accent border border-accent/20">
                  <Sparkles className="w-4 h-4" />
                </div>
              </div>

              <div className="relative space-y-5">
                <div className="absolute left-[5px] top-2 bottom-3 w-px bg-border" />
                {featuredMilestones.map((milestone, index) => (
                  <div key={milestone.id || `${milestone.phase}-${index}`} className="relative pl-7 group">
                    <span
                      className={`absolute left-0 top-1.5 w-[11px] h-[11px] rounded-full border-2 transition-all duration-300 ${
                        index === 0
                          ? 'bg-accent border-accent shadow-[0_0_12px_rgb(var(--accent))]'
                          : 'bg-surface border-accent group-hover:bg-accent'
                      }`}
                    />
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-accent">
                        {milestone.phase}
                      </span>
                      <span className="text-[11px] font-mono text-secondary-muted">
                        {milestone.period}
                      </span>
                    </div>
                    <h4 className="text-sm font-semibold text-primary mt-0.5 group-hover:text-accent transition-colors">
                      {milestone.title}
                    </h4>
                    <p className="text-xs text-secondary leading-relaxed mt-0.5 line-clamp-2">
                      {milestone.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-border/60 flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-mono text-secondary-muted">
                  <GraduationCap className="w-4 h-4" />
                  SSC (GPA 4.50) &middot; HSC Science &middot; Programming Hero Batch 13
                </span>
                <button
                  type="button"
                  onClick={() => scrollTo('certificates')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  Verified Credentials <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
