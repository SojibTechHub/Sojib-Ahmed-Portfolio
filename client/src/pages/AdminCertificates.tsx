import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, RotateCcw, Upload, Award } from 'lucide-react';
import { toast } from 'react-toastify';
import {
  getAdminCertificates,
  createAdminCertificate,
  updateAdminCertificate,
  deleteAdminCertificate,
  resetAdminCertificates,
  uploadImage,
} from '../api/adminApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Certificate } from '../types';

const CERT_IMAGE_PRESETS = [
  { label: 'PH Certificate', value: '/certificates/certificate.png' },
  { label: 'PH Recommendation', value: '/certificates/recommendation_letter.png' },
  { label: 'FlyRank Banner', value: '/images/github_featured_banner.jpg' },
  { label: 'Datheon Banner', value: '/images/linkedin_featured_banner.jpg' },
];

const emptyCert = {
  title: '',
  issuer: '',
  issuerLogo: '📜',
  badgeText: 'Verified Credential',
  date: '2026',
  duration: '',
  skills: [] as string[],
  verifyUrl: '',
  downloadUrl: '',
  credentialId: '',
  color: '#06B6D4',
  image: '/certificates/certificate.png',
  featured: true,
  category: 'ph-certification' as 'internship' | 'ph-certification',
  sectorLabel: '',
  order: 0,
};

export const AdminCertificates = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Certificate | null>(null);
  const [form, setForm] = useState<any>(emptyCert);
  const [skillsText, setSkillsText] = useState('');
  const [uploading, setUploading] = useState(false);

  const { data, isLoading } = useQuery({
    queryKey: ['adminCertificates'],
    queryFn: getAdminCertificates,
  });
  const certificates: Certificate[] = data?.data || [];

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['adminCertificates'] });
    qc.invalidateQueries({ queryKey: ['certificates'] });
    qc.invalidateQueries({ queryKey: ['adminStats'] });
  };

  const create = useMutation({
    mutationFn: createAdminCertificate,
    onSuccess: () => {
      invalidate();
      toast.success('Certificate added');
      setShowModal(false);
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Failed to add'),
  });

  const update = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateAdminCertificate(id, data),
    onSuccess: () => {
      invalidate();
      toast.success('Certificate updated');
      setShowModal(false);
      setEditing(null);
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Failed to update'),
  });

  const remove = useMutation({
    mutationFn: deleteAdminCertificate,
    onSuccess: () => {
      invalidate();
      toast.success('Certificate deleted');
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Failed to delete'),
  });

  const resetDefaults = useMutation({
    mutationFn: resetAdminCertificates,
    onSuccess: () => {
      invalidate();
      toast.success('Certificates reset to verified defaults');
    },
    onError: (e: any) => toast.error(e.response?.data?.message || 'Reset failed'),
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyCert);
    setSkillsText('');
    setShowModal(true);
  };

  const openEdit = (cert: Certificate) => {
    setEditing(cert);
    setForm({ ...emptyCert, ...cert });
    setSkillsText((cert.skills || []).join(', '));
    setShowModal(true);
  };

  const handleUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadImage(file);
      if (res?.data?.url) {
        setForm((prev: any) => ({ ...prev, image: res.data.url }));
        toast.success('Certificate image uploaded');
      }
    } catch {
      toast.error('Upload failed — select a preset or paste an image URL');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const skills = skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, skills };
    const id = editing?._id || editing?.id || editing?.customId;
    if (editing && id) {
      update.mutate({ id, data: payload });
    } else {
      create.mutate(payload);
    }
  };

  return (
    <>
      <SEO title="Manage Certificates" />
      <div>
        <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
          <div>
            <h1 className="text-2xl font-bold">Certificates &amp; Internships</h1>
            <p className="text-xs text-secondary-muted mt-1">
              Control industry offer letters, internship verifications, and Academy certifications.
            </p>
          </div>
          <div className="flex items-center gap-2.5">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                if (confirm('Reset certificates to authentic defaults?')) resetDefaults.mutate();
              }}
              loading={resetDefaults.isPending}
              icon={<RotateCcw size={15} />}
            >
              Reset Defaults
            </Button>
            <Button onClick={openCreate} icon={<Plus size={16} />}>
              Add Certificate
            </Button>
          </div>
        </div>

        {isLoading ? (
          <Skeleton className="h-20" count={4} />
        ) : certificates.length === 0 ? (
          <Card>
            <p className="text-secondary-muted text-center py-8">No certificates found.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {certificates.map((cert) => {
              const id = cert._id || cert.id || cert.customId || '';
              return (
                <Card key={id || cert.credentialId} className="flex flex-wrap sm:flex-nowrap items-center gap-4 py-4">
                  <div className="w-20 h-14 rounded-lg bg-surface-muted border border-border overflow-hidden flex items-center justify-center shrink-0">
                    {cert.image ? (
                      <img src={cert.image} alt={cert.title} className="w-full h-full object-cover" />
                    ) : (
                      <Award className="w-6 h-6 text-accent" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold truncate">{cert.title}</p>
                    <p className="text-xs text-secondary-muted">
                      {cert.issuer} · {cert.category} · {cert.credentialId}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => openEdit(cert)} className="p-2 rounded-lg hover:bg-surface-elevated">
                      <Edit2 size={14} />
                    </button>
                    <button
                      onClick={() => {
                        if (id && confirm('Delete this certificate?')) remove.mutate(id);
                      }}
                      className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </Card>
              );
            })}
          </div>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditing(null);
        }}
        title={editing ? 'Edit Certificate' : 'Add Certificate'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Issuer (e.g. FlyRank, Programming Hero)"
              value={form.issuer}
              onChange={(e) => setForm({ ...form, issuer: e.target.value })}
              required
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Badge Text"
              value={form.badgeText}
              onChange={(e) => setForm({ ...form, badgeText: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Credential ID"
              value={form.credentialId}
              onChange={(e) => setForm({ ...form, credentialId: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Date (e.g. 2026 Cohort)"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Duration / Program Subtitle"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
            />
          </div>

          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Skills (comma separated)"
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Verification URL"
              value={form.verifyUrl}
              onChange={(e) => setForm({ ...form, verifyUrl: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Download / Document URL"
              value={form.downloadUrl}
              onChange={(e) => setForm({ ...form, downloadUrl: e.target.value })}
            />
          </div>

          <div className="space-y-2">
            <div className="flex flex-wrap gap-2">
              {CERT_IMAGE_PRESETS.map((preset) => (
                <button
                  key={preset.value}
                  type="button"
                  onClick={() => setForm({ ...form, image: preset.value })}
                  className="rounded-lg border border-border bg-surface-muted px-2.5 py-1 text-xs hover:border-accent/50"
                >
                  {preset.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <input
                className="flex-1 min-w-[200px] px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
                placeholder="Image URL"
                value={form.image}
                onChange={(e) => setForm({ ...form, image: e.target.value })}
              />
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 text-xs font-medium hover:border-accent/50">
                <Upload size={14} className="text-accent" />
                <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleUpload} disabled={uploading} />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <select
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="internship">Industry Internship / Offer</option>
              <option value="ph-certification">Programming Hero Credential</option>
            </select>
            <input
              type="number"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Order"
              value={form.order ?? 0}
              onChange={(e) => setForm({ ...form, order: +e.target.value })}
            />
          </div>

          <Button type="submit" loading={create.isPending || update.isPending} className="w-full">
            {editing ? 'Update Certificate' : 'Add Certificate'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
