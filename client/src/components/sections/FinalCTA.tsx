import { ArrowRight, Mail } from 'lucide-react';
import { Container } from '../ui/Container';
import { useProfile } from '../../hooks/useProfile';
import { scrollToSection } from '../../utils/helpers';

export const FinalCTA = () => {
  const { profile } = useProfile();

  return (
    <section className="relative overflow-hidden border-t border-border/60 py-16 sm:py-20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.1)_0%,transparent_65%)]"
      />

      <Container size="lg" className="relative text-center">
        <div className="mx-auto max-w-3xl rounded-3xl border border-border bg-gradient-to-b from-surface to-surface-muted p-8 sm:p-12 shadow-glow">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest text-accent bg-accent-subtle border border-accent/20 mb-5">
            <span className="h-2 w-2 rounded-full bg-accent animate-pulse" />
            <span>Let&apos;s Collaborate</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary leading-tight">
            Ready to Build Something <span className="gradient-text">High-Impact?</span>
          </h2>

          <p className="mt-4 text-sm sm:text-base text-secondary leading-relaxed max-w-2xl mx-auto">
            Whether you&apos;re hiring a dedicated Full-Stack Engineer for your engineering team or need an architect to scale your web systems — let&apos;s connect and create something remarkable.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] px-6 text-sm font-semibold text-[#031024] shadow-[0_10px_30px_-10px_rgba(59,130,246,0.85)] hover:brightness-110 transition-all"
            >
              <span>Start a Project</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="w-full sm:w-auto inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-primary hover:border-accent/50 hover:text-accent transition-colors"
            >
              <Mail className="w-4 h-4 text-accent" />
              <span>Let&apos;s Talk</span>
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
};
