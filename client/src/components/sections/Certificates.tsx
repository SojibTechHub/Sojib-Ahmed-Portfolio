import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  Award,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Maximize2,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import api from '../../api/axiosInstance';
import { trackEvent } from '../../api/analyticsApi';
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
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const { data } = useQuery({
    queryKey: ['certificates'],
    queryFn: () => api.get('/certificates').then((r) => r.data),
    staleTime: 300000,
    retry: 1,
  });

  const apiCerts: Certificate[] = Array.isArray(data?.data) ? data.data : [];
  const certs = apiCerts.length > 0 ? apiCerts : FALLBACK_CERTIFICATES;
  const internshipCerts = certs.filter((c) => c.category === 'internship');
  const phCerts = certs.filter((c) => c.category !== 'internship');
  const filtered = activeTab === 'all' ? certs : activeTab === 'internship' ? internshipCerts : phCerts;

  const openPreview = (cert: Certificate) => {
    setPreview(cert);
    trackEvent('certificateView', cert.credentialId || cert.title);
  };

  const copyCredentialId = (e: React.MouseEvent, id?: string) => {
    e.stopPropagation();
    if (!id) return;
    navigator.clipboard?.writeText(id).catch(() => {});
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const renderCard = (cert: Certificate) => {
    const isInternship = cert.category === 'internship';
    const credId = cert.credentialId;

    return (
      <article
        key={cert._id || cert.id || credId}
        className="group relative flex flex-col rounded-2xl border border-border/90 bg-[linear-gradient(180deg,rgba(10,22,42,0.92)_0%,rgba(6,13,26,0.96)_100%)] overflow-hidden hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_22px_50px_-20px_rgba(56,189,248,0.32)] transition-all duration-300"
      >
        <div
          className={cn(
            'h-[3px] w-full',
            isInternship
              ? 'bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600'
              : 'bg-gradient-to-r from-violet-400 via-accent to-emerald-400'
          )}
        />

        {cert.image && (
          <div
            onClick={() => openPreview(cert)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                openPreview(cert);
              }
            }}
            className="relative aspect-[16/10] bg-[radial-gradient(circle_at_center,#102647_0%,#050b16_100%)] p-3 border-b border-border/80 overflow-hidden cursor-pointer"
          >
            <img
              src={cert.image}
              alt={`${cert.title} - ${cert.issuer}`}
              className="w-full h-full object-contain rounded-lg shadow-[0_12px_30px_-10px_rgba(0,0,0,0.85)] group-hover:scale-[1.025] transition-transform duration-500"
              loading="lazy"
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#040912]/80 to-transparent" />

            <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
              <Badge variant="accent" className="gap-1.5 backdrop-blur-md">
                {isInternship ? (
                  <Briefcase className="w-3 h-3 shrink-0" />
                ) : (
                  <Award className="w-3 h-3 shrink-0" />
                )}
                <span>{cert.sectorLabel || cert.badgeText || (isInternship ? 'Internship' : 'Certification')}</span>
              </Badge>

              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-mono font-semibold text-emerald-300 backdrop-blur-md">
                <ShieldCheck className="h-3 w-3" />
                Verified
              </span>
            </div>

            <button
              type="button"
              aria-label={`Inspect ${cert.title}`}
              onClick={(e) => {
                e.stopPropagation();
                openPreview(cert);
              }}
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-accent/40 bg-[#040912]/90 px-3 py-1.5 text-xs font-semibold text-primary backdrop-blur-md hover:border-accent hover:text-accent transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5 text-accent" />
              <span>Inspect</span>
            </button>
          </div>
        )}

        <div className="flex-1 flex flex-col p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
            <span className="inline-flex items-center gap-1.5 text-accent font-semibold">
              <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
              <span>{cert.issuer}</span>
            </span>
            <span className="rounded-md border border-border/80 bg-surface-muted px-2.5 py-0.5 text-[11px] text-secondary">
              {cert.date}
            </span>
          </div>

          <h3 className="mt-2.5 text-lg sm:text-xl font-bold text-primary tracking-tight group-hover:text-accent transition-colors">
            {cert.title}
          </h3>

          {cert.duration && (
            <p className="mt-1 text-xs text-secondary leading-relaxed">{cert.duration}</p>
          )}

          {credId && (
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-[#050d1b] px-3 py-2">
              <span className="text-[11px] font-mono text-secondary-muted truncate">
                Credential ID: <span className="text-primary font-semibold">{credId}</span>
              </span>
              <button
                type="button"
                onClick={(e) => copyCredentialId(e, credId)}
                className="inline-flex items-center gap-1 text-[11px] font-mono text-accent hover:underline shrink-0"
                title="Copy Credential ID"
              >
                {copiedId === credId ? (
                  <>
                    <Check className="w-3 h-3 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3 h-3" />
                    <span>Copy ID</span>
                  </>
                )}
              </button>
            </div>
          )}

          {cert.skills && cert.skills.length > 0 && (
            <div className="flex flex-wrap gap-1.5 mt-4">
              {cert.skills.slice(0, 5).map((skill) => (
                <span
                  key={skill}
                  className="inline-flex items-center gap-1 rounded-md border border-border/80 bg-surface-muted/80 px-2.5 py-1 text-[11px] font-mono text-secondary"
                >
                  <CheckCircle2 className="w-3 h-3 text-accent shrink-0" />
                  <span>{skill}</span>
                </span>
              ))}
            </div>
          )}

          <div className="mt-auto pt-5 mt-5 flex flex-wrap items-center gap-2 border-t border-border/60">
            {cert.verifyUrl && (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-solid px-3.5 py-2 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>Verify Official</span>
              </a>
            )}
            {(cert.downloadUrl || cert.verifyUrl) && (
              <a
                href={cert.downloadUrl || cert.verifyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-muted px-3 py-2 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Document</span>
              </a>
            )}
            {cert.image && (
              <button
                type="button"
                onClick={() => openPreview(cert)}
                className="ml-auto inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-2 text-xs font-medium text-secondary hover:border-accent/40 hover:text-primary transition-colors"
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Zoom</span>
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <section id="certificates" className="relative scroll-mt-20 py-20 sm:py-24 border-t border-border/60 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-72 w-72 rounded-full bg-accent/5 blur-[110px]"
      />

      <Container size="lg" className="relative z-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
          <SectionHeading
            eyebrow="Verified Credentials"
            title="Internships & Certificates"
            description="Official appointment letters, industry internships, executive recommendations, and full-stack engineering certifications."
            className="mb-0"
          />

          <div className="flex flex-wrap gap-2">
            {tabs.map((tab) => {
              const count =
                tab.id === 'all'
                  ? certs.length
                  : tab.id === 'internship'
                  ? internshipCerts.length
                  : phCerts.length;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'rounded-full border px-3.5 py-2 text-xs font-semibold transition-all duration-200',
                    activeTab === tab.id
                      ? 'border-accent/50 bg-accent-subtle text-accent shadow-[0_0_20px_-8px_rgba(56,189,248,0.65)]'
                      : 'border-border bg-surface/80 text-secondary hover:border-accent/35 hover:text-primary'
                  )}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Verified Summary Strip */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-border/80 bg-surface/70 px-4 py-3 text-xs backdrop-blur-sm">
          <div className="flex flex-wrap items-center gap-3 text-secondary">
            <span className="inline-flex items-center gap-1.5 font-mono text-accent">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>{certs.length} Verified Records</span>
            </span>
            <span className="hidden sm:inline text-border">|</span>
            <span>{internshipCerts.length} Industry Appointments & Internships</span>
            <span className="hidden sm:inline text-border">|</span>
            <span>{phCerts.length} Programming Hero Honors</span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Authenticity Verifiable</span>
          </span>
        </div>

        {activeTab === 'all' ? (
          <div className="space-y-12">
            {internshipCerts.length > 0 && (
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/10 px-3 py-1 text-xs font-mono font-semibold text-cyan-300">
                    <Briefcase className="w-3.5 h-3.5" />
                    <span>01 · Industry Appointments & Internships</span>
                  </span>
                  <div className="h-px flex-1 bg-border/60" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {internshipCerts.map(renderCard)}
                </div>
              </div>
            )}

            {phCerts.length > 0 && (
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-violet-400/35 bg-violet-500/10 px-3 py-1 text-xs font-mono font-semibold text-violet-300">
                    <Award className="w-3.5 h-3.5" />
                    <span>02 · Programming Hero Honors & Certification</span>
                  </span>
                  <div className="h-px flex-1 bg-border/60" />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
                  {phCerts.map(renderCard)}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {filtered.map(renderCard)}
          </div>
        )}
      </Container>

      <Modal isOpen={!!preview} onClose={() => setPreview(null)} title={preview?.title} size="lg">
        {preview && (
          <div className="space-y-5">
            {preview.image && (
              <div className="rounded-xl overflow-hidden border border-border bg-[#040912] p-3">
                <img
                  src={preview.image}
                  alt={preview.title}
                  className="w-full max-h-[62vh] object-contain mx-auto rounded-lg"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 rounded-xl border border-border bg-surface-muted/70 p-4 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-secondary-muted">Issuer</p>
                <p className="mt-1 font-semibold text-primary">{preview.issuer}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-secondary-muted">Issued Date</p>
                <p className="mt-1 font-semibold text-primary">{preview.date}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-secondary-muted">Credential ID</p>
                <p className="mt-1 font-mono font-semibold text-accent break-all">
                  {preview.credentialId || 'Verified Official Record'}
                </p>
              </div>
            </div>

            {preview.duration && (
              <p className="text-xs sm:text-sm text-secondary">{preview.duration}</p>
            )}

            {preview.skills && preview.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {preview.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-full border border-border bg-surface-muted px-3 py-1 text-xs font-mono text-primary"
                  >
                    <CheckCircle2 className="w-3 h-3 text-accent" />
                    {skill}
                  </span>
                ))}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border">
              <div className="flex flex-wrap items-center gap-2">
                {preview.verifyUrl && (
                  <a
                    href={preview.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl bg-accent-solid px-4 text-xs font-semibold text-accent-text shadow-glow hover:bg-accent-solid-hover transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open Official Verification</span>
                  </a>
                )}
                {(preview.downloadUrl || preview.verifyUrl) && (
                  <a
                    href={preview.downloadUrl || preview.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-surface px-4 text-xs font-medium text-primary hover:border-accent/40 hover:text-accent transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Open Document</span>
                  </a>
                )}
              </div>

              <button
                type="button"
                onClick={() => setPreview(null)}
                className="inline-flex h-10 items-center gap-2 rounded-xl border border-red-500/40 bg-red-500/10 px-4 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition-colors"
              >
                <X className="w-3.5 h-3.5" />
                <span>Close</span>
              </button>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
};
