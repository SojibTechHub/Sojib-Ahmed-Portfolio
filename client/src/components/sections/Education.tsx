import React from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronDown,
  GraduationCap,
  Sparkles,
} from 'lucide-react';
import api from '../../api/axiosInstance';
import { FALLBACK_EXPERIENCE } from '../../data/portfolioDefaults';
import { Experience } from '../../types';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { cn } from '../../utils/helpers';

export const Education = () => {
  const { data } = useQuery({
    queryKey: ['experience'],
    queryFn: () => api.get('/experience').then((r) => r.data),
    staleTime: 300000,
    retry: 1,
  });

  const apiExp: Experience[] = data?.data?.experience || [];
  const rawList: Experience[] = apiExp.length > 0 ? apiExp : FALLBACK_EXPERIENCE;
  const [showAllMilestones, setShowAllMilestones] = React.useState(false);

  const primaryList = rawList.filter((e) => e.type !== 'milestone');
  const displayList = showAllMilestones ? rawList : primaryList.length > 0 ? primaryList : rawList;

  const [collapsed, setCollapsed] = React.useState<Record<string, boolean>>({});
  const toggleCoursework = (key: string) => {
    setCollapsed((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section id="education" className="scroll-mt-20 border-t border-border/60 py-20">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <SectionHeading
            eyebrow="Academic & Journey"
            title="Education & Experience"
            description="Formal academic credentials, Programming Hero Batch 13, and production engineering milestones."
            className="mb-0"
          />
          {rawList.length > primaryList.length && (
            <button
              type="button"
              onClick={() => setShowAllMilestones((v) => !v)}
              className="rounded-full border border-border bg-surface px-4 py-1.5 text-xs font-medium text-accent hover:border-accent/40 transition-colors self-start md:self-auto"
            >
              {showAllMilestones ? 'Show Core Education & Work' : `View All Milestones (${rawList.length})`}
            </button>
          )}
        </div>

        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-2 left-4 top-2 w-px bg-gradient-to-b from-border/0 via-border/80 to-border/0 lg:left-1/2 lg:-translate-x-1/2"
          />

          <div className="space-y-10 lg:space-y-12">
            {displayList.map((item, index) => {
              const key = item._id || String(index);
              const isRight = index % 2 === 0;
              const period =
                item.endDate && item.endDate !== item.startDate
                  ? `${item.startDate} – ${item.current ? 'Present' : item.endDate}`
                  : item.startDate;
              const isOngoing = item.current || period.toLowerCase().includes('present');
              const coursework = item.skills?.length ? item.skills : item.coursework || [];
              const isOpen = !collapsed[key];
              const panelId = `education-coursework-${key}`;
              const Icon =
                item.type === 'work'
                  ? Briefcase
                  : item.type === 'certification'
                  ? Award
                  : GraduationCap;

              return (
                <div key={key} className="relative lg:grid lg:grid-cols-2">
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-1 z-10 h-3 w-3 -translate-x-1/2 rounded-full border-2 border-background bg-accent shadow-[0_0_0_4px_rgb(var(--accent)/0.12)] lg:left-1/2 lg:top-7"
                  />

                  <div className="mb-3 pl-10 lg:hidden">
                    <span className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-wide text-accent">
                      <Calendar className="h-3.5 w-3.5" />
                      {period}
                    </span>
                  </div>

                  <div
                    className={cn(
                      'hidden lg:row-start-1 lg:flex',
                      isRight ? 'lg:col-start-1 lg:justify-end lg:pr-14' : 'lg:col-start-2 lg:justify-start lg:pl-14'
                    )}
                  >
                    <span className="pt-5 font-mono text-sm font-medium tracking-wide text-accent">
                      {period}
                    </span>
                  </div>

                  <div
                    className={cn(
                      'pl-10 lg:pl-0',
                      isRight ? 'lg:col-start-2 lg:row-start-1 lg:pl-14' : 'lg:col-start-1 lg:row-start-1 lg:pr-14'
                    )}
                  >
                    <article className="group relative overflow-hidden rounded-2xl border border-border/80 bg-surface shadow-glow transition-colors hover:border-accent/40">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-accent/5 blur-3xl transition-colors duration-500 group-hover:bg-accent/10"
                      />

                      <div className="relative p-5 sm:p-6">
                        <div className="flex items-start gap-3.5">
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/25 bg-accent-subtle/40 text-accent shadow-sm">
                            <Icon className="h-5 w-5" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <h3 className="text-lg font-bold leading-snug tracking-tight text-primary transition-colors group-hover:text-accent sm:text-xl">
                              {item.title}
                            </h3>

                            <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm">
                              {(item.company || item.subtitle) && (
                                <span className="inline-flex items-center gap-1.5 font-medium text-accent">
                                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                                  {item.subtitle || item.company}
                                </span>
                              )}
                              {item.board && (
                                <span className="inline-flex items-center gap-1.5 text-secondary-muted">
                                  <BookOpen className="h-3.5 w-3.5 shrink-0 text-accent/70" />
                                  {item.board}
                                </span>
                              )}
                            </div>
                          </div>
                        </div>

                        <div className="mt-4 flex flex-wrap items-center gap-2">
                          {isOngoing ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/30 bg-accent-subtle px-2.5 py-1 font-mono text-[10px] font-semibold text-accent">
                              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                              Ongoing / Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-surface-muted px-2.5 py-1 font-mono text-[10px] font-medium text-secondary">
                              <CheckCircle2 className="h-3 w-3 text-accent" />
                              Completed
                            </span>
                          )}

                          {item.gpa && (
                            <span className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-elevated px-2.5 py-1 font-mono text-[10px] font-semibold text-primary">
                              <Award className="h-3 w-3 text-accent" />
                              {item.gpa}
                            </span>
                          )}
                        </div>

                        {item.description && (
                          <p className="mt-4 text-sm leading-relaxed text-secondary">
                            {item.description}
                          </p>
                        )}

                        {coursework.length > 0 && (
                          <div className="mt-5 border-t border-border/60 pt-4">
                            <button
                              type="button"
                              onClick={() => toggleCoursework(key)}
                              aria-expanded={isOpen}
                              aria-controls={panelId}
                              className="flex w-full items-center justify-between gap-3 rounded-md text-left font-mono text-[11px] uppercase tracking-wider text-secondary-muted transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                            >
                              <span className="flex items-center gap-1.5">
                                <Sparkles className="h-3 w-3 text-accent" />
                                Key Competencies &amp; Coursework
                              </span>
                              <ChevronDown
                                className={cn(
                                  'h-4 w-4 shrink-0 text-accent transition-transform duration-200',
                                  isOpen && 'rotate-180'
                                )}
                              />
                            </button>

                            {isOpen && (
                              <div id={panelId} className="mt-3 flex flex-wrap gap-1.5">
                                {coursework.map((course) => (
                                  <span
                                    key={course}
                                    className="rounded-md border border-accent/20 bg-accent-subtle/30 px-2.5 py-1 text-[11px] font-medium text-accent"
                                  >
                                    {course}
                                  </span>
                                ))}
                              </div>
                            )}
                          </div>
                        )}

                        {item.group && (
                          <div className="mt-4 flex items-center justify-between gap-3 border-t border-border/60 pt-3 font-mono text-[11px] text-secondary-muted">
                            <span>Major / Concentration:</span>
                            <span className="font-semibold text-accent">{item.group}</span>
                          </div>
                        )}
                      </div>
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
};
