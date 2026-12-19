import { useQuery } from '@tanstack/react-query';
import {
  FolderOpen,
  MessageSquare,
  FileText,
  Layers,
  ArrowRight,
  Award,
  Briefcase,
  MessageCircle,
  Eye,
  MousePointerClick,
  FileDown,
  BarChart3,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getAdminStats } from '../api/adminApi';
import { Card } from '../components/ui/Card';
import { Skeleton } from '../components/ui/Skeleton';
import { SEO } from '../components/common/SEO';

export const AdminDashboard = () => {
  const navigate = useNavigate();
  const { data, isLoading } = useQuery({ queryKey: ['adminStats'], queryFn: getAdminStats });
  const stats = data?.data;
  const analytics = stats?.analytics;
  const topProjects: { slug: string; count: number }[] = analytics?.topProjects || [];
  const maxProjCount = Math.max(1, ...topProjects.map((p) => p.count));

  const statCards = [
    { label: 'Projects', value: stats?.totalProjects, icon: FolderOpen, color: 'from-blue-500 to-blue-600', href: '/admin/projects' },
    { label: 'Skills', value: stats?.totalSkills, icon: Layers, color: 'from-orange-500 to-orange-600', href: '/admin/skills' },
    { label: 'Certificates', value: stats?.totalCertificates, icon: Award, color: 'from-cyan-500 to-sky-600', href: '/admin/certificates' },
    { label: 'Timeline Items', value: stats?.totalExperience, icon: Briefcase, color: 'from-emerald-500 to-teal-600', href: '/admin/experience' },
    { label: 'Blog Posts', value: stats?.totalBlogPosts, icon: FileText, color: 'from-purple-500 to-purple-600', href: '/admin/blog' },
    { label: 'Testimonials', value: stats?.totalTestimonials, icon: MessageCircle, color: 'from-pink-500 to-rose-600', href: '/admin/testimonials' },
    { label: 'Unread Messages', value: stats?.unreadMessages, icon: MessageSquare, color: 'from-green-500 to-green-600', href: '/admin/messages' },
  ];

  const analyticsCards = [
    { label: 'Portfolio Page Views', value: analytics?.pageViews ?? 0, icon: Eye },
    { label: 'Project Case Studies Opened', value: analytics?.projectViews ?? 0, icon: MousePointerClick },
    { label: 'Resume Views & Downloads', value: analytics?.resumeClicks ?? 0, icon: FileDown },
    { label: 'Certificate Previews', value: analytics?.certificateViews ?? 0, icon: Award },
  ];

  return (
    <>
      <SEO title="Admin Dashboard" />
      <div className="space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-display font-bold">Admin Control Center</h1>
            <p className="text-xs text-[var(--color-muted)] mt-1">
              Manage all portfolio content, visibility toggles, and live visitor engagement.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/admin/settings')}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3.5 py-2 text-xs font-semibold hover:border-[var(--color-accent)] transition-colors"
          >
            Edit Profile & Section Visibility
          </button>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Skeleton className="h-32" count={4} />
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {statCards.map((card) => (
              <Card key={card.label} hover onClick={() => navigate(card.href)} className="relative overflow-hidden">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-[var(--color-muted)] mb-1">{card.label}</p>
                    <p className="text-3xl font-display font-bold">{card.value ?? 0}</p>
                  </div>
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${card.color} opacity-20`}>
                    <card.icon size={28} className="text-white" />
                  </div>
                </div>
                <ArrowRight size={16} className="absolute bottom-4 right-4 text-[var(--color-muted)]" />
              </Card>
            ))}
          </div>
        )}

        {/* Portfolio Analytics Summary */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <Card className="lg:col-span-7">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 size={18} className="text-[var(--color-accent)]" />
              <h2 className="text-lg font-display font-bold">Live Portfolio Analytics</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {analyticsCards.map((item) => (
                <div
                  key={item.label}
                  className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 flex items-center justify-between"
                >
                  <div>
                    <p className="text-xs text-[var(--color-muted)]">{item.label}</p>
                    <p className="text-2xl font-display font-bold mt-1">{item.value}</p>
                  </div>
                  <div className="p-2.5 rounded-lg bg-[var(--color-accent)]/10 text-[var(--color-accent)]">
                    <item.icon size={20} />
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="lg:col-span-5">
            <h2 className="text-lg font-display font-bold mb-4">Top Viewed Projects</h2>
            {topProjects.length === 0 ? (
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                Project click data will appear here as visitors open Case Study modals on the live portfolio.
              </p>
            ) : (
              <div className="space-y-3">
                {topProjects.map((item) => (
                  <div key={item.slug}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-mono truncate pr-2">{item.slug}</span>
                      <span className="font-semibold text-[var(--color-accent)]">{item.count} views</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--color-surface)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--color-accent)]"
                        style={{ width: `${Math.round((item.count / maxProjCount) * 100)}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <Card>
          <h2 className="text-lg font-display font-bold mb-4">Quick Actions</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: 'Manage Projects', href: '/admin/projects' },
              { label: 'Manage Skills', href: '/admin/skills' },
              { label: 'Manage Certificates', href: '/admin/certificates' },
              { label: 'Manage Experience', href: '/admin/experience' },
              { label: 'Manage Testimonials', href: '/admin/testimonials' },
              { label: 'Manage Blog Posts', href: '/admin/blog' },
              { label: 'Read Messages', href: '/admin/messages' },
              { label: 'Edit Profile & Visibility', href: '/admin/settings' },
            ].map((action) => (
              <button
                key={action.label}
                onClick={() => navigate(action.href)}
                className="p-4 rounded-xl bg-[var(--color-surface)] border border-[var(--color-border)] hover:border-[var(--color-accent)] text-sm font-medium transition-all text-left"
              >
                {action.label}
              </button>
            ))}
          </div>
        </Card>
      </div>
    </>
  );
};
