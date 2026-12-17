import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { Plus, Edit2, Trash2, FileText, Upload } from 'lucide-react';
import { toast } from 'react-toastify';
import {
  getAdminBlogs,
  createAdminBlog,
  updateAdminBlog,
  deleteAdminBlog,
  uploadImage,
} from '../api/adminApi';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Modal } from '../components/ui/Modal';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';
import { Blog } from '../types';

const emptyBlog = {
  title: '',
  content: '',
  excerpt: '',
  coverImage: '',
  category: 'general',
  tags: [] as string[],
  published: false,
  readTime: 5,
  author: 'Sojib Ahmed',
};

export const AdminBlog = () => {
  const qc = useQueryClient();
  const [showModal, setShowModal] = useState(false);
  const [editing, setEditing] = useState<Blog | null>(null);
  const [form, setForm] = useState<any>(emptyBlog);
  const [tagInput, setTagInput] = useState('');
  const [uploading, setUploading] = useState(false);

  const { data, isLoading } = useQuery({ queryKey: ['adminBlogs'], queryFn: getAdminBlogs });
  const blogs: Blog[] = data?.data || [];

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['adminBlogs'] });
    qc.invalidateQueries({ queryKey: ['blogs'] });
    qc.invalidateQueries({ queryKey: ['adminStats'] });
  };

  const create = useMutation({
    mutationFn: createAdminBlog,
    onSuccess: () => {
      invalidate();
      toast.success('Blog created');
      setShowModal(false);
      setForm(emptyBlog);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const update = useMutation({
    mutationFn: ({ id, data }: any) => updateAdminBlog(id, data),
    onSuccess: () => {
      invalidate();
      toast.success('Blog updated');
      setShowModal(false);
      setEditing(null);
      setForm(emptyBlog);
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });
  const remove = useMutation({
    mutationFn: deleteAdminBlog,
    onSuccess: () => {
      invalidate();
      toast.success('Blog deleted');
    },
    onError: (e: any) => toast.error(e.response?.data?.message),
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editing) update.mutate({ id: editing._id, data: form });
    else create.mutate(form);
  };

  const addTag = () => {
    if (tagInput.trim() && !form.tags.includes(tagInput.trim())) {
      setForm({ ...form, tags: [...form.tags, tagInput.trim()] });
      setTagInput('');
    }
  };

  const handleCoverUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const res = await uploadImage(file);
      if (res?.data?.url) {
        setForm((prev: any) => ({ ...prev, coverImage: res.data.url }));
        toast.success('Cover uploaded');
      }
    } catch {
      toast.error('Upload failed — paste cover URL directly or configure Cloudinary');
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <SEO title="Manage Blog" />
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">Blog Posts</h1>
          <Button
            onClick={() => {
              setEditing(null);
              setForm(emptyBlog);
              setShowModal(true);
            }}
            icon={<Plus size={16} />}
          >
            New Post
          </Button>
        </div>
        {isLoading ? (
          <Skeleton className="h-16" count={4} />
        ) : blogs.length === 0 ? (
          <Card>
            <p className="text-secondary-muted text-center py-8">No blog posts yet.</p>
          </Card>
        ) : (
          <div className="space-y-3">
            {blogs.map((blog) => (
              <Card key={blog._id} className="flex items-center gap-4 py-4">
                <FileText size={20} className="text-accent shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{blog.title}</p>
                  <p className="text-xs text-secondary-muted">
                    {blog.category} · {blog.published ? 'Published' : 'Draft'} · {blog.readTime || 5} min ·{' '}
                    {new Date(blog.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setEditing(blog);
                      setForm({ ...emptyBlog, ...blog });
                      setShowModal(true);
                    }}
                    className="p-2 rounded-lg hover:bg-surface-elevated"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button
                    onClick={() => {
                      if (confirm('Delete?')) remove.mutate(blog._id);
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
        title={editing ? 'Edit Post' : 'New Post'}
        size="lg"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            required
          />
          <textarea
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Content (HTML)"
            rows={7}
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            required
          />
          <input
            className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
            placeholder="Excerpt"
            value={form.excerpt}
            onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
          />
          <div className="flex flex-wrap gap-3 items-center">
            <input
              className="flex-1 min-w-[200px] px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Cover image URL"
              value={form.coverImage}
              onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            />
            <label className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-lg border border-border bg-surface-muted px-3 text-xs font-medium hover:border-accent/50">
              <Upload size={14} className="text-accent" />
              <span>{uploading ? 'Uploading...' : 'Upload'}</span>
              <input type="file" accept="image/*" className="hidden" onChange={handleCoverUpload} disabled={uploading} />
            </label>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Category"
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            />
            <input
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Author"
              value={form.author || ''}
              onChange={(e) => setForm({ ...form, author: e.target.value })}
            />
            <input
              type="number"
              min={1}
              className="w-full px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Read time (min)"
              value={form.readTime ?? 5}
              onChange={(e) => setForm({ ...form, readTime: +e.target.value })}
            />
          </div>
          <div className="flex gap-2">
            <input
              className="flex-1 px-4 py-2.5 rounded-lg bg-surface-muted border border-border text-sm"
              placeholder="Add tag"
              value={tagInput}
              onChange={(e) => setTagInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
            />
            <Button type="button" size="md" onClick={addTag}>
              Add Tag
            </Button>
          </div>
          {form.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {form.tags.map((t: string) => (
                <span
                  key={t}
                  className="px-2.5 py-1 text-xs rounded-lg bg-accent-subtle text-accent flex items-center gap-1"
                >
                  {t}
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, tags: form.tags.filter((x: string) => x !== t) })}
                    className="hover:text-red-400"
                  >
                    &times;
                  </button>
                </span>
              ))}
            </div>
          )}
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm({ ...form, published: e.target.checked })}
            />{' '}
            Published
          </label>
          <Button type="submit" loading={create.isPending || update.isPending} className="w-full">
            {editing ? 'Update' : 'Create'}
          </Button>
        </form>
      </Modal>
    </>
  );
};
