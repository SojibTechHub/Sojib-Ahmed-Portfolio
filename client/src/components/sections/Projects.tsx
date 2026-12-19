import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileCode2,
  Github,
  KeyRound,
  X,
} from 'lucide-react';
import { getProjects } from '../../api/projectsApi';
import { trackEvent } from '../../api/analyticsApi';
import { FALLBACK_PROJECTS } from '../../data/portfolioDefaults';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';
import { SectionHeading } from '../ui/SectionHeading';
import { Skeleton } from '../ui/Skeleton';
import { Project } from '../../types';
import { cn, scrollToSection } from '../../utils/helpers';

export const toProjectArray = (data: any): Project[] => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.data)) return data.data;
  if (Array.isArray(data?.data?.projects)) return data.data.projects;
  return [];
};

export const normalizeProjectCategory = (project: Project): 'full-stack' | 'frontend' | 'backend' => {
  const cat = (project.category || '').toLowerCase();
  if (cat === 'frontend') return 'frontend';
  if (cat === 'backend' || cat === 'api') return 'backend';
  return 'full-stack';
};

export const ProjectCard = ({
  project,
  onSelect,
}: {
  project: Project;
  featuredLayout?: boolean;
  onSelect: () => void;
}) => {
  const thumb = project.thumbnail || project.image || project.images?.[0];
  const hasLive = Boolean(project.liveUrl?.trim());
  const hasGithub = Boolean(project.githubUrl?.trim());

  return (
    <article
      onClick={onSelect}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface overflow-hidden transition-all duration-300 hover:border-accent/45 hover:shadow-glow cursor-pointer"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted/60 border-b border-border p-3">
        <div className="relative w-full h-full rounded-xl overflow-hidden">
          {thumb ? (
            <img
              src={thumb}
              alt={project.title}
              className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-surface">
              <span className="text-4xl font-bold text-accent/25">{project.title[0]}</span>
            </div>
          )}
        </div>

        <div className="absolute top-4 left-4 z-10 flex flex-wrap gap-1.5">
          <Badge variant="accent" className="capitalize">
            {project.category}
          </Badge>
          {project.featured && <Badge variant="success">Featured</Badge>}
        </div>
      </div>

      <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-2.5">
          <div>
            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-primary group-hover:text-accent transition-colors">
              {project.title}
            </h3>
            {project.subtitle && (
              <p className="mt-0.5 text-xs text-accent/90 font-mono line-clamp-1">
                {project.subtitle}
              </p>
            )}
          </div>

          <p className="text-xs sm:text-sm text-secondary leading-relaxed line-clamp-2">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.techStack.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="outline" className="text-[11px] py-0">
                {tech}
              </Badge>
            ))}
            {project.techStack.length > 5 && (
              <Badge variant="muted" className="text-[11px] py-0">
                +{project.techStack.length - 5}
              </Badge>
            )}
          </div>
        </div>

        <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-accent-solid px-3 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
          >
            <span>View Details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>

          <div className="flex items-center gap-2">
            {hasGithub && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub repository`}
                title="GitHub Repo"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-2.5 text-xs font-medium text-primary hover:text-accent hover:border-accent/40 transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Repo</span>
              </a>
            )}
            {hasLive && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} Live Link`}
                title="Live Link"
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-accent/40 bg-accent-subtle/50 px-2.5 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Live</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const ProjectCaseStudyModal = ({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) => {
  const thumb = project?.thumbnail || project?.image || project?.images?.[0];

  return (
    <Modal isOpen={!!project} onClose={onClose} title={project?.title} size="lg">
      {project && (
        <div className="space-y-5">
          <div className="h-44 sm:h-64 md:h-72 w-full rounded-xl bg-surface-muted border border-border overflow-hidden">
            {thumb ? (
              <img src={thumb} alt={project.title} className="w-full h-full object-cover object-top" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-6xl font-bold text-accent/20">{project.title[0]}</span>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-border/60">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent" className="capitalize">{project.category}</Badge>
              {project.featured && <Badge variant="success">Featured</Badge>}
              {project.role && <Badge variant="outline">{project.role}</Badge>}
              {project.year && <Badge variant="outline">{project.year}</Badge>}
            </div>

            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent-solid px-3.5 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
                >
                  <ExternalLink size={14} /> Live Link
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3.5 text-xs font-medium text-primary hover:border-accent/50 transition-colors"
                >
                  <Github size={14} /> Repo Link
                </a>
              )}
              {project.docsUrl && (
                <a
                  href={project.docsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3.5 text-xs font-medium text-primary hover:border-accent/50 transition-colors"
                >
                  <FileCode2 size={14} /> Server / Client Repo
                </a>
              )}
            </div>
          </div>

          {project.subtitle && <p className="text-xs sm:text-sm font-mono text-accent">{project.subtitle}</p>}

          {(project.problem || project.solution) ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {project.problem && (
                <div className="rounded-xl border border-border bg-surface-muted/70 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
                    Problem Statement
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">{project.problem}</p>
                </div>
              )}
              {project.solution && (
                <div className="rounded-xl border border-border bg-surface-muted/70 p-4">
                  <h4 className="font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
                    Engineered Solution
                  </h4>
                  <p className="text-xs sm:text-sm text-secondary leading-relaxed">{project.solution}</p>
                </div>
              )}
            </div>
          ) : (
            <div
              className="text-xs sm:text-sm text-secondary leading-relaxed space-y-2"
              dangerouslySetInnerHTML={{ __html: project.longDescription || project.description }}
            />
          )}

          {project.features && project.features.length > 0 && (
            <div>
              <h4 className="font-mono font-semibold mb-2.5 text-xs text-secondary-muted uppercase tracking-wider">
                Key Features &amp; Architecture
              </h4>
              <ul className="space-y-2">
                {project.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-secondary">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div>
            <h4 className="font-mono font-semibold mb-2.5 text-xs text-secondary-muted uppercase tracking-wider">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {project.techStack.map((t) => (
                <Badge key={t} variant="accent" className="rounded-md px-2.5 py-1 text-xs">
                  {t}
                </Badge>
              ))}
            </div>
          </div>

          {(project.credentials?.user || project.credentials?.admin) && (
            <div className="rounded-xl border border-accent/30 bg-accent-subtle/15 p-4 space-y-2">
              <h4 className="font-mono text-xs uppercase tracking-wider text-accent flex items-center gap-1.5">
                <KeyRound className="w-3.5 h-3.5" />
                Demo Credentials
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono text-secondary break-all">
                {project.credentials?.user && (
                  <p>
                    User: <span className="text-primary">{project.credentials.user}</span>
                  </p>
                )}
                {project.credentials?.admin && (
                  <p>
                    Admin: <span className="text-primary">{project.credentials.admin}</span>
                  </p>
                )}
              </div>
            </div>
          )}

          {/* Bottom Action & Close Bar */}
          <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-accent-solid px-4 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
                >
                  <ExternalLink size={14} /> Open Live Project
                </a>
              )}
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-4 text-xs font-medium text-primary hover:border-accent/50 transition-colors"
                >
                  <Github size={14} /> Open Repository
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold text-red-300 hover:bg-red-500/20 hover:text-white transition-colors"
            >
              <X size={14} />
              <span>Close</span>
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
};

const pages = [
  { page: 1, key: 'full-stack' as const, heading: 'Page 1 · Full-Stack Projects' },
  { page: 2, key: 'frontend' as const, heading: 'Page 2 · Frontend Projects' },
  { page: 3, key: 'backend' as const, heading: 'Page 3 · Backend Projects' },
];

export const Projects = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selected, setSelected] = useState<Project | null>(null);
  const { data, isLoading } = useQuery({ queryKey: ['projects'], queryFn: getProjects, staleTime: 300000, retry: 1 });

  const apiList = toProjectArray(data);
  const allProjects: Project[] = isLoading ? [] : apiList.length > 0 ? apiList : FALLBACK_PROJECTS;

  const fullStackList = allProjects.filter((p) => normalizeProjectCategory(p) === 'full-stack').slice(0, 4);
  const frontendList = allProjects.filter((p) => normalizeProjectCategory(p) === 'frontend');
  const backendList = allProjects.filter((p) => normalizeProjectCategory(p) === 'backend');

  const openProjectModal = (project: Project) => {
    setSelected(project);
    trackEvent('projectView', project.slug || project.title);
  };

  const activeList =
    currentPage === 1 ? fullStackList : currentPage === 2 ? frontendList : backendList;
  const activeMeta = pages.find((p) => p.page === currentPage) || pages[0];

  const handlePageSwitch = (page: number) => {
    setCurrentPage(page);
    scrollToSection('projects');
  };

  return (
    <section id="projects" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-6">
          <SectionHeading
            eyebrow="Selected Works"
            title="Featured Projects"
            description="Page 1 showcases 4 flagship Full-Stack systems; Page 2 showcases Frontend and Page 3 showcases Backend REST APIs."
            className="mb-0"
          />

          <div className="flex flex-wrap items-center gap-2">
            {pages.map((p) => {
              const count =
                p.page === 1 ? fullStackList.length : p.page === 2 ? frontendList.length : backendList.length;
              const isActive = currentPage === p.page;
              return (
                <button
                  key={p.page}
                  type="button"
                  onClick={() => handlePageSwitch(p.page)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    isActive
                      ? 'border-accent/40 bg-accent-subtle text-accent'
                      : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
                  )}
                >
                  Page {p.page} &middot; {p.key === 'full-stack' ? 'Full-Stack' : p.key === 'frontend' ? 'Frontend' : 'Backend'} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <span className="font-mono text-xs uppercase tracking-widest text-accent">
            {activeMeta.heading} ({activeList.length})
          </span>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
          >
            <span>Open All Projects Page ({allProjects.length})</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="h-48" />
                <Skeleton className="h-4 w-20" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
              </div>
            ))}
          </div>
        ) : activeList.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-12 text-center">
            <p className="text-secondary text-base">No projects in this page yet.</p>
          </div>
        ) : (
          <div
            className={cn(
              'grid grid-cols-1 gap-8',
              currentPage === 1 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'
            )}
          >
            {activeList.map((project) => (
              <ProjectCard
                key={project._id}
                project={project}
                onSelect={() => openProjectModal(project)}
              />
            ))}
          </div>
        )}

        {/* Bottom 3-Page Pagination Controls */}
        <div className="mt-10 pt-6 border-t border-border/60 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => handlePageSwitch(Math.max(1, currentPage - 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-primary hover:border-accent/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Prev</span>
            </button>

            {[
              { p: 1, label: '1 · Full-Stack' },
              { p: 2, label: '2 · Frontend' },
              { p: 3, label: '3 · Backend' },
            ].map(({ p, label }) => (
              <button
                key={p}
                type="button"
                onClick={() => handlePageSwitch(p)}
                className={cn(
                  'inline-flex h-9 items-center justify-center rounded-lg border px-3 text-xs font-mono font-semibold transition-colors',
                  currentPage === p
                    ? 'border-accent bg-accent-solid text-accent-text shadow-glow'
                    : 'border-border bg-surface text-secondary hover:border-accent/40 hover:text-primary'
                )}
              >
                {label}
              </button>
            ))}

            <button
              type="button"
              disabled={currentPage === 3}
              onClick={() => handlePageSwitch(Math.min(3, currentPage + 1))}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-border bg-surface px-3 text-xs font-medium text-primary hover:border-accent/40 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <span>Next</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <Link
            to="/projects"
            className="inline-flex h-9 items-center gap-2 rounded-lg border border-accent/40 bg-accent-subtle/50 px-4 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors"
          >
            <span>View All Projects Page</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </Container>

      <ProjectCaseStudyModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
};
