import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowLeft, Search, Sparkles, X } from 'lucide-react';
import { getProjects } from '../api/projectsApi';
import { FALLBACK_PROJECTS } from '../data/portfolioDefaults';
import { Container } from '../components/ui/Container';
import { SectionHeading } from '../components/ui/SectionHeading';
import { SEO } from '../components/common/SEO';
import {
  ProjectCard,
  ProjectCaseStudyModal,
  normalizeProjectCategory,
  toProjectArray,
} from '../components/sections/Projects';
import { Project } from '../types';
import { cn } from '../utils/helpers';

const filterOptions = [
  { label: 'All Projects', value: 'all' },
  { label: 'Full-Stack', value: 'full-stack' },
  { label: 'Frontend', value: 'frontend' },
  { label: 'Backend & APIs', value: 'backend' },
] as const;

const TECH_TAGS = ['All Tech', 'React', 'Next.js', 'TypeScript', 'Node.js', 'MongoDB', 'Redis', 'Socket.IO', 'Gemini AI'];

export const AllProjects = () => {
  const [filter, setFilter] = useState<'all' | 'full-stack' | 'frontend' | 'backend'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All Tech');
  const [selected, setSelected] = useState<Project | null>(null);
  const { data, isLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects, staleTime: 300000, retry: 1 });

  const apiList = toProjectArray(data);
  const allProjects: Project[] = isLoading ? [] : apiList.length > 0 ? apiList : FALLBACK_PROJECTS;

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allProjects.filter((p) => {
      if (filter !== 'all' && normalizeProjectCategory(p) !== filter) return false;
      if (
        selectedTech !== 'All Tech' &&
        !(p.techStack || []).some((t) => t.toLowerCase().includes(selectedTech.toLowerCase()))
      ) {
        return false;
      }
      if (!q) return true;
      const haystack = [
        p.title,
        p.subtitle,
        p.description,
        p.problem,
        p.solution,
        p.role,
        ...(p.techStack || []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [allProjects, filter, searchQuery, selectedTech]);

  const resetFilters = () => {
    setFilter('all');
    setSearchQuery('');
    setSelectedTech('All Tech');
  };

  return (
    <>
      <SEO
        title="All Projects | Sojib Ahmed"
        description="Complete archive of Full-Stack, Frontend, and Backend engineering projects by Sojib Ahmed."
      />
      <section className="py-12 sm:py-16 min-h-screen">
        <Container size="lg">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-mono text-accent hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
            <SectionHeading
              eyebrow="Complete Archive"
              title="All Projects"
              description={`Explore all ${allProjects.length} production Full-Stack, Frontend, and Backend REST API systems.`}
              className="mb-0"
            />

            <div className="flex flex-wrap gap-2">
              {filterOptions.map((opt) => {
                const count =
                  opt.value === 'all'
                    ? allProjects.length
                    : allProjects.filter((p) => normalizeProjectCategory(p) === opt.value).length;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setFilter(opt.value)}
                    className={cn(
                      'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                      filter === opt.value
                        ? 'border-accent/40 bg-accent-subtle text-accent'
                        : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
                    )}
                  >
                    {opt.label} ({count})
                  </button>
                );
              })}
            </div>
          </div>

          {/* Search & Quick Tech Filters */}
          <div className="mb-8 rounded-2xl border border-border bg-surface/80 p-4 space-y-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-secondary-muted" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search projects by title, technology (e.g. Redis, WebRTC, Next.js), or architecture..."
                className="w-full rounded-xl border border-border bg-background/80 pl-10 pr-10 py-2.5 text-sm text-primary placeholder:text-secondary-muted focus:border-accent focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-secondary-muted hover:text-primary"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-secondary-muted mr-1">
                <Sparkles className="w-3 h-3 text-accent" />
                <span>Tech Filter:</span>
              </span>
              {TECH_TAGS.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => setSelectedTech(tag)}
                  className={cn(
                    'rounded-lg border px-2.5 py-1 text-[11px] font-mono transition-colors',
                    selectedTech === tag
                      ? 'border-accent/50 bg-accent/15 text-accent font-semibold'
                      : 'border-border/80 bg-surface-muted text-secondary hover:border-accent/30 hover:text-primary'
                  )}
                >
                  {tag}
                </button>
              ))}
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filtered.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  onSelect={() => setSelected(project)}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-border bg-surface/70 p-10 text-center space-y-3">
              <p className="text-base font-semibold text-primary">No matching projects found</p>
              <p className="text-xs text-secondary">
                Try adjusting your search query, category filter, or technology tag.
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="inline-flex items-center gap-1.5 rounded-xl bg-accent-solid px-4 py-2 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          )}
        </Container>
      </section>

      <ProjectCaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
};
