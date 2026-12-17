import { Activity, ArrowUpRight, GitBranch, GitFork, Star } from 'lucide-react';
import { PINNED_REPOS } from '../../data/portfolioDefaults';
import { useProfile } from '../../hooks/useProfile';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';

const contributions = [
  [3, 0, 1, 2, 4, 0, 1],
  [0, 2, 3, 1, 0, 3, 2],
  [4, 1, 0, 3, 2, 1, 0],
  [0, 3, 2, 1, 4, 0, 3],
  [1, 0, 4, 2, 0, 3, 1],
  [3, 2, 0, 4, 1, 0, 2],
  [0, 1, 3, 0, 2, 4, 1],
  [2, 0, 1, 3, 0, 2, 3],
  [1, 3, 2, 0, 4, 1, 0],
  [0, 2, 0, 1, 3, 2, 4],
  [3, 1, 4, 0, 1, 3, 0],
  [2, 0, 3, 4, 0, 2, 1],
  [3, 2, 1, 4, 2, 0, 3],
  [1, 4, 2, 3, 1, 2, 4],
  [2, 3, 4, 1, 3, 4, 2],
  [4, 2, 3, 2, 4, 3, 1],
];

const intensityColors = [
  'rgba(15, 23, 42, 0.9)',
  'rgba(14, 116, 144, 0.45)',
  'rgba(2, 132, 199, 0.65)',
  'rgba(56, 189, 248, 0.8)',
  'rgba(125, 211, 252, 1)',
];

export const GitHubSection = () => {
  const { profile } = useProfile();

  return (
    <section id="github" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Open Source"
            title="Building in Public"
            description="Public repositories and active engineering velocity on GitHub."
            className="mb-0"
          />

          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-accent/30 bg-accent-subtle px-4 py-2 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors self-start md:self-auto"
            >
              <span>Follow @{profile.github.split('/').pop() || 'SojibTechHub'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          )}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 mb-8">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-accent" />
              <span className="text-sm font-semibold text-primary">Contribution Activity</span>
            </div>
            <span className="text-xs font-mono text-secondary-muted">200+ contributions in 2026</span>
          </div>

          <div className="overflow-x-auto pb-1">
            <div className="flex gap-1.5 min-w-max">
              {contributions.map((week, wi) => (
                <div key={wi} className="flex flex-col gap-1.5">
                  {week.map((intensity, di) => (
                    <div
                      key={`${wi}-${di}`}
                      className="w-3.5 h-3.5 rounded-sm border border-border/40"
                      style={{ backgroundColor: intensityColors[intensity] }}
                      title={`${intensity} contributions`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PINNED_REPOS.map((repo) => (
            <a
              key={repo.name}
              href={repo.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-col rounded-2xl border border-border bg-surface p-6 hover:border-accent/40 hover:bg-surface-elevated transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <span className="inline-flex items-center gap-2 text-sm font-bold text-primary group-hover:text-accent transition-colors">
                  <GitBranch className="w-4 h-4 text-accent" />
                  {repo.name}
                </span>
                <ArrowUpRight className="w-4 h-4 text-secondary group-hover:text-accent transition-colors" />
              </div>

              <p className="text-xs text-secondary leading-relaxed flex-1">{repo.description}</p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {repo.topics.map((t) => (
                  <span
                    key={t}
                    className="rounded-md border border-border/70 bg-surface-muted px-2 py-0.5 text-[10px] font-mono text-secondary"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-border/60 flex items-center justify-between text-xs font-mono text-secondary-muted">
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: repo.langColor }} />
                  {repo.language}
                </span>
                <span className="inline-flex items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3.5 h-3.5" /> {repo.stars}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3.5 h-3.5" /> {repo.forks}
                  </span>
                </span>
              </div>
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
};
