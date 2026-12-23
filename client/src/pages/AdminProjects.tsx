import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, Eye, EyeOff, Upload } from 'lucide-react';
import { toast } from 'react-toastify';
import {
  getAdminProjects,
  createAdminProject,
  updateAdminProject,
  deleteAdminProject,
  uploadImage,
} from '../api/adminApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Project } from '../types';

const PROJECT_IMAGE_PRESETS = [
  { label: 'ShopX BD', value: '/images/shopx.jpg' },
  { label: 'FoodFlow', value: '/images/foodflow.jpg' },
  { label: 'SkillForge', value: '/images/skillforge.jpg' },
  { label: 'StartupForge', value: '/images/startupforge.jpg' },
  { label: 'TypeMarket', value: '/images/typemarket.jpg' },
  { label: 'InvestProp AI', value: '/images/investprop.jpg' },
  { label: 'Issue Tracker', value: '/images/issuetracker.jpg' },
  { label: 'Pet Adoption', value: '/images/petadoption.jpg' },
  { label: 'Job Finder', value: '/images/jobfinder.jpg' },
  { label: 'Books API', value: '/images/booksplatform.jpg' },
];

const emptyProject = {
  title: '',
  subtitle: '',
  description: '',
  longDescription: '',
  problem: '',
  solution: '',
  role: 'Full-Stack Developer',
  year: '2026',
  techStack: [] as string[],
  features: [] as string[],
  thumbnail: '',
  images: [] as string[],
  liveUrl: '',
  githubUrl: '',
  docsUrl: '',
  caseStudyUrl: '',
  credentials: { user: '', admin: '' },
  challenges: '',
  improvements: '',
  category: 'full-stack',
  featured: false,
  visible: true,
  order: 0,
};

export const AdminProjects = () => {
  const queryClient = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [form, setForm] = useState<any>(emptyProject);
  const [techInput, setTechInput] = useState('');
  const [featuresInput, setFeaturesInput] = useState('');
  const [uploading, setUploading] = useState(false);

  const { data, isLoading } = useQuery({ queryKey: ['adminProjects'], queryFn: getAdminProjects });
  const projects: Project[] = data?.data || [];

  const invalidate = () => {
    queryClient.invalidateQueries({ queryKey: ['adminProjects'] });
    queryClient.invalidateQueries({ queryKey: ['projects'] });
    queryClient.invalidateQueries({ queryKey: ['adminStats'] });
  };

  const createMutation = useMutation({
    mutationFn: createAdminProject,
    onSuccess: () => {
      invalidate();
      toast.success('Project created');
      setShowModal(false);
      setForm(emptyProject);
      setTechInput('');
    },
    onError: (err: any) => toast.error(err.response?.data?.message || 'Failed to create'),
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: string; data: any }) => updateAdminProject(id, data),
    onSuccess: () => {
      invalidate();
      toast.success('Project updated');
      setShowModal(false);
      setEditing(null);
      setForm(emptyProject);
      setTechInput('');
    },
    onError: (err: any) => toast.error(err.response?.data?.message || 'Failed to update'),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteAdminProject,
    onSuccess: () => {
      invalidate();
      toast.success('Project deleted');
    },
    onError: (err: any) => toast.error(err.response?.data?.message || 'Failed to delete'),
  });

  const openCreate = () => {
    setEditing(null);
    setForm(emptyProject);
    setTechInput('');
    setFeaturesInput('');
    setShowModal(true);
  };

  const openEdit = (project: Project) => {
    setEditing(project);
    setForm({
      ...emptyProject,
      ...project,
      thumbnail: project.thumbnail || project.image || '',
      credentials: { user: project.credentials?.user || '', admin: project.credentials?.admin || '' },
    });
    setTechInput((project.techStack || []).join(', '));
    setFeaturesInput((project.features || []).join('\n'));
    setShowModal(true);
  };

  const handleThumbUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadImage(file);
      if (res?.data?.url) {
        setForm((prev: any) => ({ ...prev, thumbnail: res.data.url }));
        toast.success('Thumbnail uploaded');
      }
    } catch {
      toast.error('Upload failed — paste thumbnail URL directly or configure Cloudinary');
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const techStack = techInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const features = featuresInput
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, techStack, features, image: form.thumbnail };
    if (editing) {
      updateMutation.mutate({ id: editing._id, data: payload });
    } else {
      createMutation.mutate(payload);
    }
  };

  return (
    <>
      <SEO title="Manage Projects" />
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Projects</h1>
          <Button onClick={openCreate} icon={<Plus size={16} />}>
            Add Project
          </Button>
        </div>

        {isLoading ? (
          <Skeleton className="h-16" count={5} />
        ) : projects.length === 0 ? (
          <Card>
            <p className="text-secondary-muted text-center py-8">No projects yet. Create your first project!</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {projects.map((project) => (
              <Card key={project._id} className="flex items-center gap-4 py-4">
                <div className="w-16 h-12 rounded-lg bg-accent-subtle border border-border overflow-hidden flex items-center justify-center text-sm font-bold text-accent shrink-0">
                  {project.thumbnail ? (
                    <img src={project.thumbnail} alt={project.title} className="w-full h-full object-cover" />
                  ) : (
                    project.title[0]
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{project.title}</p>
                  <p className="text-xs text-secondary-muted">
                    {project.category} · {project.techStack.length} technologies · Order #{project.order ?? 0}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {project.featured && (
                    <span className="text-xs px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400">
                      Featured
                    </span>
                  )}
                  {project.visible ? (
                    <Eye size={14} className="text-accent" />
                  ) : (
                    <EyeOff size={14} className="text-secondary-muted" />
                  )}
                  <button onClick={() => openEdit(project)} className="p-2 rounded-lg hover:bg-surface-elevated">
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete this project?')) deleteMutation.mutate(project._id);
                    }}
                    className="p-2 rounded-lg hover:bg-red-500/10 text-red-400"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => {
          setShowModal(false);
          setEditing(null);
        }}
        title={editing ? 'Edit Project' : 'Add Project'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Project Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              required
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Subtitle / Architecture summary"
              value={form.subtitle || ''}
              onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Role (e.g. Full-Stack Developer)"
              value={form.role || ''}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Year (e.g. 2026)"
              value={form.year || ''}
              onChange={(e) => setForm({ ...form, year: e.target.value })}
            />
          </div>
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Short description"
            rows={2}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <textarea
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Problem statement"
              rows={3}
              value={form.problem || ''}
              onChange={(e) => setForm({ ...form, problem: e.target.value })}
            />
            <textarea
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Engineered solution"
              rows={3}
              value={form.solution || ''}
              onChange={(e) => setForm({ ...form, solution: e.target.value })}
            />
          </div>
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Key features (one per line)"
            rows={3}
            value={featuresInput}
            onChange={(e) => setFeaturesInput(e.target.value)}
          />
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Long description (HTML optional)"
            rows={2}
            value={form.longDescription}
            onChange={(e) => setForm({ ...form, longDescription: e.target.value })}
          />
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Tech Stack (comma separated, e.g. React 19, Node.js, MongoDB)"
            value={techInput}
            onChange={(e) => setTechInput(e.target.value)}
          />
          <div className="space-y-2">
            <div className="flex flex-wrap gap-1.5">
              {PROJECT_IMAGE_PRESETS.map((p) => (
                <button
                  key={p.value}
                  type="button"
                  onClick={() => setForm({ ...form, thumbnail: p.value })}
                  className="rounded-md border border-border bg-surface-muted px-2 py-1 text-[11px] hover:border-accent/50"
                >
                  {p.label}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-3 items-center">
              <input
                className="flex-1 min-w-[200px] px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
                placeholder="Thumbnail / Screenshot URL"
                value={form.thumbnail}
                onChange={(e) => setForm({ ...form, thumbnail: e.target.value })}
              />
              <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 text-xs font-medium hover:border-accent/50">
                <Upload size={14} className="text-accent" />
                <span>{uploading ? 'Uploading...' : 'Upload'}</span>
                <input type="file" accept="image/*" className="hidden" onChange={handleThumbUpload} disabled={uploading} />
              </label>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Live URL"
              value={form.liveUrl}
              onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="GitHub URL"
              value={form.githubUrl}
              onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Server / Docs Repo URL"
              value={form.docsUrl || ''}
              onChange={(e) => setForm({ ...form, docsUrl: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Demo User Credential (optional)"
              value={form.credentials?.user || ''}
              onChange={(e) =>
                setForm({ ...form, credentials: { ...form.credentials, user: e.target.value } })
              }
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Demo Admin Credential (optional)"
              value={form.credentials?.admin || ''}
              onChange={(e) =>
                setForm({ ...form, credentials: { ...form.credentials, admin: e.target.value } })
              }
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <select
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              <option value="full-stack">Full-Stack</option>
              <option value="frontend">Frontend</option>
              <option value="backend">Backend &amp; API</option>
              <option value="fullstack">Fullstack (Legacy)</option>
              <option value="api">API</option>
              <option value="opensource">Open Source</option>
              <option value="mobile">Mobile</option>
            </select>
            <input
              type="number"
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Display order"
              value={form.order ?? 0}
              onChange={(e) => setForm({ ...form, order: +e.target.value })}
            />
          </div>
          <div className="flex items-center gap-6 text-sm">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />{' '}
              Featured
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.visible}
                onChange={(e) => setForm({ ...form, visible: e.target.checked })}
              />{' '}
              Visible
            </label>
          </div>
          <Button type="submit" loading={createMutation.isPending || updateMutation.isPending} className="w-full">
            {editing ? 'Update Project' : 'Create Project'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
