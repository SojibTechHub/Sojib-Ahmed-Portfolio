import { useQuery } from '@tanstack/react-query';
import { FileDown, FileText, Phone, Mail, MapPin, Cake, ExternalLink } from 'lucide-react';
import api from '../../api/axiosInstance';
import { trackEvent } from '../../api/analyticsApi';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { useProfile } from '../../hooks/useProfile';
import { Experience } from '../../types';
import { PROFILE_INFO } from '../../utils/constants';

export const CV = () => {
  const { profile } = useProfile();
  const { data } = useQuery({
    queryKey: ['experience'],
    queryFn: () => api.get('/experience').then((r) => r.data),
    staleTime: 300000,
    retry: 0,
  });

  const apiEdu: Experience[] = data?.data?.education || [];
  const educationList =
    apiEdu.length > 0
      ? apiEdu.map((e) => ({
          id: e._id,
          degree: e.title,
          institution: e.company || e.location,
          period: `${e.startDate} – ${e.current ? 'Present' : e.endDate || ''}`,
          gpa: e.gpa || '',
          group: e.group || '',
        }))
      : PROFILE_INFO.education;

  return (
    <section id="resume" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <SectionHeading
          eyebrow="Resume"
          title="Resume & Snapshot"
          description="Preview a quick summary of my profile or view and download the full PDF resume on Google Drive."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8">
            <div className="rounded-2xl border border-border bg-surface shadow-glow overflow-hidden">
              <div className="bg-[linear-gradient(135deg,#0b2240_0%,#071426_60%,#0e2a4d_100%)] border-b border-border p-6 sm:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-accent">
                      Developer Resume
                    </span>
                    <h3 className="mt-1 text-2xl sm:text-3xl font-bold tracking-tight text-primary">
                      {profile.name}
                    </h3>
                    <p className="text-sm font-medium text-accent mt-0.5">{profile.role}</p>
                  </div>

                  <div className="min-w-0 space-y-1.5 text-xs text-secondary font-mono">
                    <div className="flex items-center gap-2 min-w-0">
                      <Mail className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span className="break-all">{profile.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{profile.phone}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                      <span>{profile.location}</span>
                    </div>
                    {profile.birthDate && (
                      <div className="flex items-center gap-2">
                        <Cake className="w-3.5 h-3.5 text-accent" />
                        <span>{profile.birthDate}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
                <div className="md:col-span-5 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
                      Core Skills
                    </h4>
                    <div className="space-y-3">
                      {[
                        { name: 'React 19 / Next.js 16', pct: 94 },
                        { name: 'TypeScript / JavaScript', pct: 92 },
                        { name: 'Node.js / Express.js', pct: 90 },
                        { name: 'MongoDB Atlas / Redis', pct: 88 },
                        { name: 'Socket.IO / WebRTC', pct: 85 },
                        { name: 'Tailwind CSS / Gemini AI', pct: 92 },
                      ].map((s) => (
                        <div key={s.name}>
                          <div className="text-xs text-primary mb-1.5 flex justify-between font-medium">
                            <span>{s.name}</span>
                            <span className="font-mono text-secondary-muted">{s.pct}%</span>
                          </div>
                          <div className="h-1.5 bg-surface-muted border border-border/60 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-[linear-gradient(90deg,#3b9bff_0%,#38bdf8_100%)] rounded-full"
                              style={{ width: `${s.pct}%` }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                      Languages
                    </h4>
                    {profile.languages.map((lang) => (
                      <p key={lang} className="text-xs text-secondary mt-1">
                        {lang}
                      </p>
                    ))}
                  </div>
                </div>

                <div className="md:col-span-7 space-y-6">
                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
                      Education
                    </h4>
                    <div className="space-y-4">
                      {educationList.map((edu) => (
                        <div key={edu.id} className="rounded-xl border border-border bg-surface-muted/70 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-sm font-semibold text-primary">{edu.degree}</p>
                            <span className="font-mono text-[11px] text-accent">{edu.period}</span>
                          </div>
                          <p className="text-xs text-secondary mt-1">
                            {edu.institution} {edu.gpa ? `· ${edu.gpa}` : `· ${edu.group}`}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-mono text-xs uppercase tracking-widest text-accent mb-2">
                      Credentials &amp; Links
                    </h4>
                    <div className="space-y-1.5 text-xs text-secondary font-mono break-all">
                      {profile.github && <p>GitHub: {profile.github.replace(/^https?:\/\//, '')}</p>}
                      {profile.linkedin && <p>LinkedIn: {profile.linkedin.replace(/^https?:\/\//, '')}</p>}
                      <p>Appointments: FlyRank · Datheon AI Systems</p>
                      <p>Certification: Programming Hero Batch 13</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-border bg-gradient-to-b from-surface to-surface-muted p-6 sm:p-8 text-center shadow-glow">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl border border-accent/30 bg-accent-subtle text-accent">
                <FileText className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-primary mb-2">Download Resume</h3>
              <p className="text-sm text-secondary mb-6 leading-relaxed">
                PDF format hosted on Google Drive, kept updated with latest projects and skills.
              </p>

              <div className="space-y-3">
                <a
                  href={profile.resumeDownloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('resumeClick', 'download')}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] px-5 text-sm font-medium text-[#031024] shadow-[0_10px_35px_-10px_rgba(59,130,246,0.85)] transition-all hover:brightness-110"
                >
                  <FileDown className="w-4 h-4" />
                  <span>Download PDF</span>
                </a>

                <a
                  href={profile.resumeViewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('resumeClick', 'drive-view')}
                  className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg border border-accent/40 bg-surface-muted/70 px-5 text-sm font-medium text-primary transition-all hover:border-accent/70 hover:bg-surface-elevated"
                >
                  <ExternalLink className="w-4 h-4 text-accent" />
                  <span>View Resume (Drive)</span>
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent('resumeClick', 'local-pdf')}
                  className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg border border-border bg-surface/70 px-5 text-xs font-mono text-secondary transition-all hover:border-accent/50 hover:text-accent"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Open Direct PDF</span>
                </a>
              </div>

              <p className="text-xs font-mono text-secondary-muted mt-4">Updated: 2026</p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
