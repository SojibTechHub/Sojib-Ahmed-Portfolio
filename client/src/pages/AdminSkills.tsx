import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2 } from 'lucide-react';
import { toast } from 'react-toastify';
import { getAdminSkills, createAdminSkill, updateAdminSkill, deleteAdminSkill } from '../api/adminApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Skill } from '../types';

const emptySkill = {
  name: '',
  iconName: '',
  category: 'frontend',
  description: '',
  experienceLevel: 'Advanced',
  repoProof: '',
  color: '#38bdf8',
  proficiency: 85,
  yearsExp: 1,
  order: 0,
};

export const AdminSkills = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Skill | null>(null);
  const [form, setForm] = useState<any>(emptySkill);

  const { data, isLoading } = useQuery({ queryKey: ['adminSkills'], queryFn: getAdminSkills });
  const skills: Skill[] = data?.data || [];

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['adminSkills'] });
    qc.invalidateQueries({ queryKey: ['skills'] });
    qc.invalidateQueries({ queryKey: ['adminStats'] });
  };

  const create = useMutation({
    mutationFn: createAdminSkill,
    onSuccess: () => {
      invalidate();
      toast.success('Skill created');
      setShowModal(false);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const update = useMutation({
    mutationFn: ({ id, data }: any) => updateAdminSkill(id, data),
    onSuccess: () => {
      invalidate();
      toast.success('Skill updated');
      setShowModal(false);
      setEditing(null);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const remove = useMutation({
    mutationFn: deleteAdminSkill,
    onSuccess: () => {
      invalidate();
      toast.success('Skill deleted');
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) update.mutate({ id: editing._id, data: form });
    else create.mutate(form);
  };

  return (
    <>
      <SEO title="Manage Skills" />
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Skills</h1>
          <Button
            onClick={() => {
              setEditing(null);
              setForm(emptySkill);
              setShowModal(true);
            }}
            icon={<Plus size={16} />}
          >
            Add Skill
          </Button>
        </div>
        {isLoading ? (
          <Skeleton className="h-16" count={6} />
        ) : skills.length === 0 ? (
          <Card>
            <p className="text-secondary-muted text-center py-8">No skills in database yet.</p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {skills.map((skill) => (
              <Card key={skill._id} className="flex items-center justify-between py-3">
                <div>
                  <p className="font-medium">{skill.name}</p>
                  <p className="text-xs text-secondary-muted">
                    {skill.category} · {skill.experienceLevel || `${skill.proficiency}%`} · Order #{skill.order ?? 0}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditing(skill);
                      setForm(skill);
                      setShowModal(true);
                    }}
                    className="p-2 rounded-lg hover:bg-surface-elevated"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete?')) remove.mutate(skill._id);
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
        title={editing ? 'Edit Skill' : 'Add Skill'}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Skill name (e.g. React.js)"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Icon key (e.g. react, node, mongodb)"
            value={form.iconName}
            onChange={(e) => setForm({ ...form, iconName: e.target.value })}
          />
          <select
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
          >
            <option value="frontend">Frontend</option>
            <option value="backend">Backend &amp; Real-Time</option>
            <option value="database">Database &amp; Auth</option>
            <option value="devops">DevOps &amp; Cloud</option>
            <option value="ai-services">AI &amp; Services</option>
            <option value="tools">Developer Tools</option>
          </select>
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Experience Level (Expert / Advanced / Intermediate)"
            value={form.experienceLevel || 'Advanced'}
            onChange={(e) => setForm({ ...form, experienceLevel: e.target.value })}
          />
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Technical Description"
            rows={2}
            value={form.description || ''}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Production Repo Proof (e.g. ShopX BD, FoodFlow)"
            value={form.repoProof || ''}
            onChange={(e) => setForm({ ...form, repoProof: e.target.value })}
          />
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="text-xs text-secondary-muted">Proficiency (%)</label>
              <input
                type="number"
                className="w-full px-3 py-2 rounded-lg bg-surface-muted border border-border text-sm mt-1"
                value={form.proficiency}
                onChange={(e) => setForm({ ...form, proficiency: +e.target.value })}
                min={0}
                max={100}
              />
            </div>
            <div>
              <label className="text-xs text-secondary-muted">Years Exp</label>
              <input
                type="number"
                className="w-full px-3 py-2 rounded-lg bg-surface-muted border border-border text-sm mt-1"
                value={form.yearsExp}
                onChange={(e) => setForm({ ...form, yearsExp: +e.target.value })}
                min={0}
              />
            </div>
            <div>
              <label className="text-xs text-secondary-muted">Order</label>
              <input
                type="number"
                className="w-full px-3 py-2 rounded-lg bg-surface-muted border border-border text-sm mt-1"
                value={form.order ?? 0}
                onChange={(e) => setForm({ ...form, order: +e.target.value })}
              />
            </div>
          </div>
          <Button type="submit" loading={create.isPending || update.isPending} className="w-full">
            {editing ? 'Update' : 'Create'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
