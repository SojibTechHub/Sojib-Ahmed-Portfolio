import { ArrowRight, Bot, Code, Layers, LayoutDashboard, Server, ShoppingCart } from 'lucide-react';
import { PROCESS_STEPS, SERVICES_LIST } from '../../data/portfolioDefaults';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { scrollToSection } from '../../utils/helpers';

const iconMap: Record<string, typeof Layers> = {
  fullstack: Layers,
  frontend: Code,
  backend: Server,
  ai: Bot,
  ecommerce: ShoppingCart,
  dashboard: LayoutDashboard,
};

export const Services = () => {
  const scrollToContact = () => scrollToSection('contact');

  return (
    <section id="services" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <SectionHeading
          eyebrow="What I Offer"
          title="Engineering Services & Process"
          description="Production-ready web development, AI integrations, and full-stack system delivery from concept to launch."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES_LIST.map((service) => {
            const Icon = iconMap[service.id] || Layers;
            return (
              <article
                key={service.id}
                className="group relative flex flex-col rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:bg-surface-elevated transition-[background-color,border-color] duration-200"
              >
                {service.popular && (
                  <div className="absolute top-5 right-5">
                    <Badge variant="accent">Most Popular</Badge>
                  </div>
                )}

                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-accent/30 bg-accent-subtle text-accent">
                  <Icon className="w-5 h-5" />
                </div>

                <h3 className="text-lg font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
                  {service.title}
                </h3>
                <p className="mt-2 text-xs sm:text-sm text-secondary leading-relaxed">
                  {service.description}
                </p>

                <ul className="mt-4 space-y-1.5 flex-1">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-secondary">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  onClick={scrollToContact}
                  className="mt-5 pt-4 border-t border-border/60 inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
                >
                  <span>Discuss Project</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </article>
            );
          })}
        </div>

        {/* 4-Step Delivery Workflow */}
        <div className="mt-14 pt-12 border-t border-border/60">
          <div className="mb-8">
            <span className="font-mono text-xs uppercase tracking-widest text-accent">Delivery Workflow</span>
            <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
              How I Bring Ideas to Life
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS_STEPS.map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-border bg-surface/80 p-5 hover:border-accent/40 transition-colors"
              >
                <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-accent/30 bg-accent-subtle font-mono text-sm font-bold text-accent">
                  {step.number}
                </div>
                <h4 className="text-base font-bold text-primary mb-1.5">{step.title}</h4>
                <p className="text-xs text-secondary leading-relaxed mb-3">{step.description}</p>
                <ul className="space-y-1">
                  {step.details.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-[11px] font-mono text-secondary-muted">
                      <span className="h-1 w-1 rounded-full bg-accent" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};
