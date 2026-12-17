import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, Briefcase, GraduationCap } from 'lucide-react';
import { toast } from 'react-toastify';
import api from '../api/axiosInstance';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Experience } from '../types';

const emptyExp = {
  type: 'education',
  title: '',
  subtitle: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  highlight: false,
  description: '',
  gpa: '',
  board: '',
  group: '',
  coursework: [] as string[],
  skills: [] as string[],
};

export const AdminExperience = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Experience | null>(null);
  const [form, setForm] = useState<any>(emptyExp);
  const [courseworkInput, setCourseworkInput] = useState('');

  const { data, isLoading } = useQuery({
    queryKey: ['adminExperience'],
    queryFn: () => api.get('/experience').then((r) => r.data),
  });
  const allExp: Experience[] = data?.data?.experience || [];

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['adminExperience'] });
    qc.invalidateQueries({ queryKey: ['experience'] });
  };

  const create = useMutation({
    mutationFn: (d: any) => api.post('/admin/experience', d),
    onSuccess: () => {
      invalidate();
      toast.success('Created');
      setShowModal(false);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const update = useMutation({
    mutationFn: ({ id, data }: any) => api.put(`/admin/experience/${id}`, data),
    onSuccess: () => {
      invalidate();
      toast.success('Updated');
      setShowModal(false);
      setEditing(null);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const remove = useMutation({
    mutationFn: (id: string) => api.delete(`/admin/experience/${id}`),
    onSuccess: () => {
      invalidate();
      toast.success('Deleted');
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const list = courseworkInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    const payload = { ...form, coursework: list, skills: list };
    if (editing) update.mutate({ id: editing._id, data: payload });
    else create.mutate(payload);
  };

  return (
    <>
      <SEO title="Experience" />
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Education &amp; Experience</h1>
          <Button
            onClick={() => {
              setEditing(null);
              setForm(emptyExp);
              setCourseworkInput('');
              setShowModal(true);
            }}
            icon={<Plus size={16} />}
          >
            Add Entry
          </Button>
        </div>
        {isLoading ? (
          <Skeleton className="h-16" count={4} />
        ) : allExp.length === 0 ? (
          <Card>
            <p className="text-secondary-muted text-center py-8">No entries yet.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {allExp.map((exp) => (
              <Card key={exp._id} className="flex items-center gap-4 py-4">
                {exp.type === 'work' ? (
                  <Briefcase size={20} className="text-accent shrink-0" />
                ) : (
                  <GraduationCap size={20} className="text-emerald-400 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{exp.title}</p>
                  <p className="text-xs text-secondary-muted">
                    {exp.company} · {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                    {exp.gpa ? ` · ${exp.gpa}` : ''}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditing(exp);
                      setForm({ ...emptyExp, ...exp });
                      setCourseworkInput(((exp.skills?.length ? exp.skills : exp.coursework) || []).join(', '));
                      setShowModal(true);
                    }}
                    className="p-2 rounded-lg hover:bg-surface-elevated"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete?')) remove.mutate(exp._id);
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
        title={editing ? 'Edit Entry' : 'Add Entry'}
        size="md"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <select
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            value={form.type}
            onChange={(e) => setForm({ ...form, type: e.target.value })}
          >
            <option value="education">Education</option>
            <option value="certification">Certification / Program</option>
            <option value="milestone">Engineering Milestone</option>
            <option value="work">Work / Appointment</option>
          </select>
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Subtitle (e.g. Programming Hero | Full-Stack Program)"
            value={form.subtitle || ''}
            onChange={(e) => setForm({ ...form, subtitle: e.target.value })}
          />
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Title / Degree"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="School / Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Board (optional)"
              value={form.board || ''}
              onChange={(e) => setForm({ ...form, board: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Group / Major"
              value={form.group || ''}
              onChange={(e) => setForm({ ...form, group: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="GPA (e.g. GPA: 4.50 / 5.00)"
              value={form.gpa || ''}
              onChange={(e) => setForm({ ...form, gpa: e.target.value })}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Start date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              required
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="End date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              disabled={form.current}
            />
          </div>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.current}
              onChange={(e) => setForm({ ...form, current: e.target.checked })}
            />{' '}
            Currently here / ongoing
          </label>
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Subjects / Skills (comma separated)"
            value={courseworkInput}
            onChange={(e) => setCourseworkInput(e.target.value)}
          />
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Description"
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <Button type="submit" loading={create.isPending || update.isPending} className="w-full">
            {editing ? 'Update' : 'Create'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
