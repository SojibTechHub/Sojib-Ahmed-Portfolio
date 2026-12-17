import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Award, Briefcase, CheckCircle2, Download, ExternalLink, Eye, ShieldCheck } from 'lucide-react';
import api from '../../api/axiosInstance';
import { FALLBACK_CERTIFICATES } from '../../data/portfolioDefaults';
import { Certificate } from '../../types';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { Modal } from '../ui/Modal';
import { SectionHeading } from '../ui/SectionHeading';
import { cn } from '../../utils/helpers';

const tabs = [
  { id: 'all', label: 'All Credentials' },
  { id: 'internship', label: 'Internships & Appointments' },
  { id: 'ph-certification', label: 'Programming Hero' },
] as const;

export const Certificates = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'internship' | 'ph-certification'>('all');
  const [preview, setPreview] = useState<Certificate | null>(null);

  const { data } = useQuery({
    queryKey: ['certificates'],
    queryFn: () => api.get('/certificates').then((r) => r.data),
    staleTime: 300000,
    retry: 1,
  });

  const apiCerts: Certificate[] = Array.isArray(data?.data) ? data.data : [];
  const certs = apiCerts.length > 0 ? apiCerts : FALLBACK_CERTIFICATES;
  const filtered = activeTab === 'all' ? certs : certs.filter((c) => c.category === activeTab);

  return (
    <section id="certificates" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="Verified Credentials"
            title="Internships & Certificates"
            description="Official appointment letters, industry internships, executive recommendations, and full-stack engineering certifications."
            className="mb-0"
          />

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab.id === 'all' ? certs.length : certs.filter((c) => c.category === tab.id).length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                    activeTab === tab.id
                      ? 'border-accent/40 bg-accent-subtle text-accent'
                      : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
                  )}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {filtered.map((cert) => (
            <article
              key={cert._id || cert.id || cert.credentialId}
              className="group flex flex-col rounded-2xl border border-border bg-surface overflow-hidden hover:border-accent/40 hover:bg-surface-elevated transition-all duration-300"
            >
              {cert.image && (
                <div
                  onClick={() => setPreview(cert)}
                  className="relative aspect-[16/9] bg-surface-muted border-b border-border overflow-hidden cursor-pointer"
                >
                  <img
                    src={cert.image}
                    alt={`${cert.title} - ${cert.issuer}`}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 right-3 flex flex-wrap gap-1.5">
                    <Badge variant="accent" className="gap-1.5">
                      {cert.category === 'internship' ? (
                        <Briefcase className="w-3 h-3 shrink-0" />
                      ) : (
                        <Award className="w-3 h-3 shrink-0" />
                      )}
                      <span>{cert.sectorLabel || cert.badgeText}</span>
                    </Badge>
                  </div>
                  <button
                    type="button"
                    aria-label={`Preview ${cert.title}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreview(cert);
                    }}
                    className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-border/80 bg-background/90 px-2.5 py-1.5 text-xs font-medium text-primary hover:border-accent/50 hover:text-accent transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    Preview
                  </button>
                </div>
              )}

              <div className="flex-1 flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-accent">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{cert.issuer}</span>
                      <span>&middot;</span>
                      <span>{cert.date}</span>
                    </div>
                    <h3 className="mt-1.5 text-lg font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
                      {cert.title}
                    </h3>
                    {cert.duration && (
                      <p className="mt-0.5 text-xs text-secondary">{cert.duration}</p>
                    )}
                  </div>
                </div>

                {cert.credentialId && (
                  <p className="mt-3 text-[11px] font-mono text-secondary-muted">
                    Credential ID: <span className="text-primary">{cert.credentialId}</span>
                  </p>
                )}

                {cert.skills && cert.skills.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {cert.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-surface-muted px-2 py-0.5 text-[11px] font-mono text-secondary"
                      >
                        <CheckCircle2 className="w-3 h-3 text-accent" />
                        {skill}
                      </span>
                    ))}
                  </div>
                )}

                <div className="mt-auto pt-5 flex flex-wrap items-center gap-2.5 border-t border-border/60">
                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent-subtle border border-accent/30 px-3 py-1.5 text-xs font-semibold text-accent hover:bg-accent/20 transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      Verify Record
                    </a>
                  )}
                  {(cert.downloadUrl || cert.verifyUrl) && (
                    <a
                      href={cert.downloadUrl || cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3 py-1.5 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Document
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </Container>

      <Modal isOpen={!!preview} onClose={() => setPreview(null)} title={preview?.title} size="lg">
        {preview && (
          <div className="space-y-4">
            {preview.image && (
              <div className="rounded-xl overflow-hidden border border-border bg-surface-muted">
                <img src={preview.image} alt={preview.title} className="w-full max-h-[65vh] object-contain mx-auto" />
              </div>
            )}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
              <div className="text-xs font-mono text-secondary">
                {preview.issuer} &middot; {preview.credentialId}
              </div>
              {preview.verifyUrl && (
                <a
                  href={preview.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-2 rounded-lg bg-accent-solid px-4 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open Official Verification
                </a>
              )}
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
