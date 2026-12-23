import { lazy, Suspense, useEffect, useState } from 'react';
import { ArrowRight, Download, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { Badge } from '../ui/Badge';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { useProfile } from '../../hooks/useProfile';
import { scrollToSection } from '../../utils/helpers';
import { Profile } from '../../types';

const LanyardBadge = lazy(() => import('./LanyardBadge'));

const heroStyles = `
@keyframes heroNeon{0%,100%{opacity:.75;transform:scale(1)}50%{opacity:1;transform:scale(1.07)}}
@keyframes heroStreak{0%,100%{opacity:.4}50%{opacity:.85}}
@keyframes heroFadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@keyframes heroGridDrift{from{background-position:0 0,0 0}to{background-position:64px 64px,64px 64px}}
.hero-neon{transform-origin:80% 40%;animation:heroNeon 6s ease-in-out infinite}
.hero-streak{animation:heroStreak 8s ease-in-out infinite}
.hero-content{animation:heroFadeUp .9s cubic-bezier(.22,.68,.35,1) both}
.hero-portrait{animation:heroFadeUp 1.1s cubic-bezier(.22,.68,.35,1) .15s both}
.hero-grid{
  background-image:linear-gradient(to right,rgba(56,189,248,.08) 1px,transparent 1px),
                   linear-gradient(to bottom,rgba(56,189,248,.08) 1px,transparent 1px);
  background-size:64px 64px;
  background-position:0 0,0 0;
  animation:heroGridDrift 16s linear infinite;
  -webkit-mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
  mask-image:radial-gradient(ellipse 70% 70% at 70% 45%,black 10%,transparent 80%);
}
@media (prefers-reduced-motion:reduce){
  .hero-neon,.hero-streak,.hero-content,.hero-portrait,.hero-grid{animation:none}
}
`;

const lanyardAccent = '#266ce1';
const lanyardAccentSoft = '#bcdcfb';
const lanyardInk = '#f2f8ff';
const lanyardMuted = '#93a9c4';
const lanyardBorder = '#1c1f26';
const lanyardFont = 'var(--font-sans), "Geist", system-ui, sans-serif';

const backTechnologyGroups = [
  {
    title: 'Frontend Development',
    items: ['React 19', 'Next.js 15 & 16', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS v4', 'TanStack Query', 'Framer Motion', 'Redux / Zustand'],
  },
  {
    title: 'Backend & Real-Time',
    items: ['Node.js', 'Express.js', 'Socket.IO', 'WebRTC', 'Upstash Redis', 'REST APIs'],
  },
  {
    title: 'Databases & Auth',
    items: ['MongoDB Atlas', 'PostgreSQL', 'JWT', 'Better Auth', 'RBAC', 'Firebase'],
  },
  {
    title: 'DevOps & Cloud',
    items: ['Docker', 'GitHub Actions', 'Vercel', 'Render', 'Postman', 'Linux'],
  },
  {
    title: 'AI & Integrations',
    items: ['Gemini AI API', 'Stripe', 'SSLCommerz', 'Leaflet GIS'],
  },
] as const;

function BackCategory({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <section
      style={{
        marginTop: 3,
        paddingTop: 3,
        borderTop: `1px solid ${lanyardBorder}`,
      }}
    >
      <h3
        style={{
          margin: '0 0 2px',
          color: lanyardAccent,
          fontFamily: lanyardFont,
          fontSize: 6.5,
          fontWeight: 700,
          lineHeight: 1.1,
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
        }}
      >
        {title}
      </h3>
      <ul
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          columnGap: 4,
          rowGap: 1.5,
          margin: 0,
          padding: 0,
          listStyle: 'none',
        }}
      >
        {items.map((item) => (
          <li
            key={item}
            style={{
              minWidth: 0,
              color: lanyardMuted,
              fontFamily: lanyardFont,
              fontSize: 6.6,
              fontWeight: 500,
              lineHeight: 1.13,
              letterSpacing: '0.003em',
              overflowWrap: 'anywhere',
            }}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

function BackLink({
  href,
  label,
  icon,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      draggable={false}
      onPointerDown={(e) => e.stopPropagation()}
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
      onClick={(e) => e.stopPropagation()}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 3,
        minWidth: 0,
        padding: '3.5px 4px',
        border: `1px solid ${lanyardBorder}`,
        borderRadius: 4,
        backgroundColor: '#121822',
        color: lanyardInk,
        fontFamily: lanyardFont,
        fontSize: 6.6,
        fontWeight: 600,
        lineHeight: 1,
        textDecoration: 'none',
        whiteSpace: 'nowrap',
      }}
    >
      <span aria-hidden="true" style={{ display: 'inline-flex', flexShrink: 0, color: lanyardAccent }}>
        {icon}
      </span>
      <span style={{ minWidth: 0 }}>{label}</span>
    </a>
  );
}

function LanyardBack({ profile }: { profile: Profile }) {
  return (
    <div
      style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        width: '100%',
        height: '100%',
        padding: '8px 9px 7px',
        backgroundColor: '#0c1015',
        backgroundImage:
          'radial-gradient(circle at 50% 0%, rgba(38, 108, 225, 0.13), transparent 42%), linear-gradient(180deg, rgba(255,255,255,0.025), transparent 34%)',
        color: lanyardMuted,
        boxShadow: `inset 0 0 0 1px ${lanyardBorder}`,
        fontFamily: lanyardFont,
        overflow: 'hidden',
      }}
    >
      <div>
        <header style={{ marginBottom: 3, paddingBottom: 3, borderBottom: `1px solid ${lanyardBorder}` }}>
          <div
            style={{
              color: lanyardAccent,
              fontSize: 6.2,
              fontWeight: 700,
              lineHeight: 1.1,
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
            }}
          >
            DEVELOPER PROFILE
          </div>
          <h2
            style={{
              margin: '3px 0 0',
              color: lanyardInk,
              fontFamily: lanyardFont,
              fontSize: 11.5,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '0.01em',
              textTransform: 'uppercase',
            }}
          >
            {profile.name}
          </h2>
          <p
            style={{
              margin: '3px 0 0',
              color: lanyardAccentSoft,
              fontSize: 7.25,
              fontWeight: 700,
              lineHeight: 1.12,
              letterSpacing: '0.055em',
              textTransform: 'uppercase',
            }}
          >
            {profile.role}
          </p>
          <p
            style={{
              margin: '2px 0 0',
              color: lanyardMuted,
              fontSize: 6.4,
              fontWeight: 500,
              lineHeight: 1.12,
              letterSpacing: '0.045em',
              textTransform: 'uppercase',
            }}
          >
            {profile.location}
          </p>
        </header>

        <div style={{ minHeight: 0 }}>
          {backTechnologyGroups.map((group) => (
            <BackCategory key={group.title} title={group.title} items={group.items} />
          ))}
        </div>
      </div>

      <nav
        aria-label="Professional links"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          gap: 3,
          marginTop: 4,
          paddingTop: 4,
          borderTop: `1px solid ${lanyardBorder}`,
        }}
      >
        <BackLink href={profile.github} label="GitHub" icon={<Github className="h-2.5 w-2.5" />} />
        <BackLink href={profile.linkedin} label="LinkedIn" icon={<Linkedin className="h-2.5 w-2.5" />} />
        <BackLink href={profile.resumeViewUrl} label="Resume" icon={<FileText className="h-2.5 w-2.5" />} />
      </nav>
    </div>
  );
}

function LanyardFront({ profile }: { profile: Profile }) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="relative h-full w-full overflow-hidden bg-[#040912]">
      {!imgError ? (
        <img
          src={profile.photo}
          alt={`${profile.name} developer ID card`}
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
          style={{ filter: 'contrast(1.06) brightness(1.06) saturate(1.04)' }}
        />
      ) : (
        <div className="flex h-full w-full items-center justify-center bg-[#0b1c33] text-4xl font-extrabold text-[#38bdf8]">
          {profile.name.slice(0, 2).toUpperCase()}
        </div>
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/15" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-[linear-gradient(to_top,rgba(4,9,18,0.94)_0%,rgba(4,9,18,0.55)_52%,transparent_100%)]" />
      <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-2">
        <div>
          <p className="text-[8px] font-mono uppercase tracking-[0.14em] text-[#38bdf8]">
            Developer ID
          </p>
          <p className="text-sm font-extrabold uppercase tracking-tight text-[#f2f8ff] leading-tight">
            {profile.name}
          </p>
          <p className="text-[10px] font-medium text-[#bcdcfb]">{profile.role}</p>
        </div>
      </div>
    </div>
  );
}

export const Hero = () => {
  const { profile } = useProfile();
  const [isMobileViewport, setIsMobileViewport] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scrollTo = (id: string) => scrollToSection(id);

  const verifiedSocials = [
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    { label: 'WhatsApp', href: profile.whatsapp, icon: WhatsAppIcon },
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : '', icon: Mail },
  ].filter((s) => Boolean(s.href));

  return (
    <section id="hero" className="relative overflow-x-clip md:overflow-visible bg-[#040912] pt-10 pb-16 sm:pt-16 sm:pb-28 md:min-h-[832px]">
      <style dangerouslySetInnerHTML={{ __html: heroStyles }} />

      {/* Blue-neon cinematic backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(160deg,#040912_0%,#071426_45%,#0a1b34_100%)]" />
        <div className="hero-neon absolute -right-10 top-[2%] h-[620px] w-[620px] rounded-full bg-[radial-gradient(circle,rgba(37,124,255,0.38),rgba(0,180,255,0.14)_45%,transparent_72%)] blur-[90px]" />
        <div className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(0,150,255,0.16),transparent_70%)] blur-[90px]" />
        <div className="hero-streak absolute left-[8%] top-[-20%] h-[140%] w-[18%] rotate-[24deg] bg-[linear-gradient(to_bottom,transparent,rgba(56,160,255,0.14)_45%,transparent)] blur-[60px]" />
        <div
          className="hero-streak absolute right-[18%] top-[-20%] h-[140%] w-[16%] -rotate-[20deg] bg-[linear-gradient(to_bottom,transparent,rgba(0,200,255,0.12)_50%,transparent)] blur-[70px]"
          style={{ animationDelay: '1.4s' }}
        />
        <div className="hero-grid absolute inset-0" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_85%_75%_at_55%_45%,transparent_35%,rgba(2,6,14,0.75)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-36 bg-[linear-gradient(to_top,rgba(4,9,18,0.95),transparent)]" />
      </div>

      <Container size="lg" className="relative">
        <div className="grid grid-cols-1 gap-8 sm:gap-10 md:grid-cols-2 md:gap-8 lg:grid-cols-12 lg:gap-12 items-center">
          {/* Left: text content */}
          <div className="hero-content min-w-0 lg:col-span-7 space-y-6 sm:space-y-8 md:space-y-6 lg:space-y-8">
            <Badge
              variant="accent"
              className="max-w-full gap-2 rounded-full border-[#38bdf8]/30 bg-[#0b1c33]/80 px-3 sm:px-3.5 py-1.5 font-mono text-[11px] sm:text-xs font-normal text-[#bfe6ff] shadow-[0_0_25px_-10px_rgba(56,189,248,0.7)]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#38bdf8] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#38bdf8]" />
              </span>
              <span className="min-w-0 break-words text-[#bfe6ff] leading-snug">{profile.role} &middot; {profile.heroBadge}</span>
            </Badge>

            <div className="space-y-4">
              <h1 className="break-words text-3xl sm:text-4xl lg:text-6xl font-extrabold tracking-tight leading-[1.08]">
                <span className="text-[#f2f8ff]">Hi, I&apos;m </span>
                <span className="bg-[linear-gradient(100deg,#ffffff_0%,#a9d8ff_55%,#38bdf8_100%)] bg-clip-text text-transparent">
                  {profile.name}
                </span>
              </h1>
              <p className="pt-2 text-base sm:text-lg lg:text-xl leading-relaxed text-[#a9bcd4] max-w-2xl">
                {profile.bio}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2 sm:gap-4 md:gap-3 lg:gap-4">
              <Button
                onClick={() => scrollTo('projects')}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] text-[#031024] shadow-[0_10px_35px_-10px_rgba(59,130,246,0.85)] hover:brightness-110 focus-visible:ring-[#38bdf8]/60"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </Button>

              <a
                href={profile.resumeDownloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#38bdf8]/40 bg-[#071426]/70 px-5 text-sm font-medium text-[#d9edff] backdrop-blur-sm transition-all duration-200 hover:border-[#38bdf8]/70 hover:bg-[#0b2240] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]/60"
              >
                <Download className="h-4 w-4" />
                Download Resume
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-3">
              <span className="mr-1 font-mono text-xs text-[#7dd3fc]">Profiles:</span>
              {verifiedSocials.map((s) => {
                const isMail = s.href.startsWith('mailto:');
                return (
                  <a
                    key={s.label}
                    href={s.href}
                    target={isMail ? undefined : '_blank'}
                    rel={isMail ? undefined : 'noopener noreferrer'}
                    aria-label={s.label}
                    title={s.label}
                    className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-lg border border-white/10 bg-[#0b1c33]/70 text-[#bfe6ff] hover:border-[#38bdf8]/60 hover:bg-[#12335c] hover:text-[#67e8f9] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38bdf8]"
                  >
                    <s.icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Right: interactive lanyard ID card */}
          <div className="hero-portrait relative mx-auto h-[520px] sm:h-[600px] md:h-[640px] w-full max-w-[340px] sm:max-w-[360px] min-w-0 md:mx-0 md:max-w-none lg:col-span-5 md:-mt-16 md:self-start">
            <Suspense
              fallback={
                <div className="mx-auto mt-10 h-[360px] w-[260px] sm:w-[280px] rounded-2xl border border-[#1c1f26] bg-[#071324] animate-pulse" />
              }
            >
              <LanyardBadge
                front={<LanyardFront profile={profile} />}
                back={<LanyardBack profile={profile} />}
                cardWidth={isMobileViewport ? 248 : 280}
                flipButton={false}
                height="100%"
                className="h-full w-full"
                canvasExtraHeight={600}
                canvasBleedX={320}
                canvasBleedLeftX={800}
              />
            </Suspense>
          </div>
        </div>
      </Container>
    </section>
  );
};
