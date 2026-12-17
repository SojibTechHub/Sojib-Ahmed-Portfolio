import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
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

export const AllProjects = () => {
  const [filter, setFilter] = useState<'all' | 'full-stack' | 'frontend' | 'backend'>('all');
  const [selected, setSelected] = useState<Project | null>(null);
  const { data, isLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects, staleTime: 300000, retry: 1 });

  const apiList = toProjectArray(data);
  const allProjects: Project[] = isLoading ? [] : apiList.length > 0 ? apiList : FALLBACK_PROJECTS;
  const filtered =
    filter === 'all' ? allProjects : allProjects.filter((p) => normalizeProjectCategory(p) === filter);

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

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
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

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onSelect={() => setSelected(project)}
              />
            ))}
          </div>
        </Container>
      </section>

      <ProjectCaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </>
  );
};
