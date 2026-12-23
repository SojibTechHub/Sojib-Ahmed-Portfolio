import { Container } from '../ui/Container';
import { useProfile } from '../../hooks/useProfile';

const tickerItems = [
  'Enterprise Full Stack Developer',
  'React 19 & Next.js 16',
  'Node.js & Express Architecture',
  'MongoDB Atlas & PostgreSQL',
  'Upstash Redis Caching',
  'Real-Time WebSockets & WebRTC',
  'Google Gemini AI Pipelines',
  'Docker & CI/CD',
  'Available for Worldwide Hire',
];

const trustbarStyles = `
@keyframes trustbarScroll {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
.trustbar-marquee-track {
  display: flex;
  width: max-content;
  will-change: transform;
  animation: trustbarScroll 24s linear infinite !important;
}
.trustbar-marquee-track:hover {
  animation-play-state: paused !important;
}
`;

export const TrustBar = () => {
  const { profile } = useProfile();
  const stats = profile.stats?.length
    ? profile.stats
    : [
        { value: 'Full Stack', label: 'MERN & Next.js Architecture' },
        { value: 'Production', label: 'Cloud Deployment & CI/CD' },
        { value: '36+', label: 'Verified Technologies' },
        { value: '100%', label: 'Code Quality & Reliability' },
      ];

  return (
    <section
      aria-label="Engineering highlights"
      className="relative overflow-hidden border-y border-border/70 bg-surface-muted/85 py-8"
    >
      <style dangerouslySetInnerHTML={{ __html: trustbarStyles }} />

      {/* Marquee Ticker Strip */}
      <div className="mb-7 overflow-hidden">
        <div className="trustbar-marquee-track gap-8">
          {[...tickerItems, ...tickerItems].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 whitespace-nowrap text-xs sm:text-sm font-mono text-secondary"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
              <span>{item}</span>
            </span>
          ))}
        </div>
      </div>

      {/* Stats Grid */}
      <Container size="lg">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-border/70 bg-surface/65 px-4 py-3.5 text-center"
            >
              <div className="text-2xl sm:text-3xl font-extrabold tracking-tight text-accent">
                {stat.value}
              </div>
              <div className="mt-0.5 text-[11px] sm:text-xs font-mono text-secondary">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};
