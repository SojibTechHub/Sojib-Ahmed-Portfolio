import { useEffect, useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  LayoutDashboard,
  FolderOpen,
  Layers,
  Award,
  Briefcase,
  MessageSquare,
  FileText,
  Settings,
  LogOut,
  Menu,
  ChevronLeft,
  MessageCircle,
  ExternalLink,
  X,
  ShieldCheck,
  Home,
} from 'lucide-react';
import { toast } from 'react-toastify';
import { cn } from '../utils/helpers';

const sidebarLinks = [
  { label: 'Dashboard', href: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Projects', href: '/admin/projects', icon: FolderOpen },
  { label: 'Skills', href: '/admin/skills', icon: Layers },
  { label: 'Certificates', href: '/admin/certificates', icon: Award },
  { label: 'Experience', href: '/admin/experience', icon: Briefcase },
  { label: 'Blog', href: '/admin/blog', icon: FileText },
  { label: 'Testimonials', href: '/admin/testimonials', icon: MessageCircle },
  { label: 'Messages', href: '/admin/messages', icon: MessageSquare },
  { label: 'Settings', href: '/admin/settings', icon: Settings },
];

export const AdminLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setSidebarOpen(false);
    }
  }, [location.pathname]);

  const currentSection =
    sidebarLinks.find((link) => location.pathname === link.href)?.label || 'Control Center';

  const logout = () => {
    localStorage.removeItem('adminToken');
    toast.success('Logged out safely');
    navigate('/admin/login');
  };

  const closeAdminToSite = () => {
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-[var(--color-bg)] flex">
      {/* Mobile Backdrop */}
      {sidebarOpen && (
        <div
          aria-hidden="true"
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-30 bg-black/65 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          'fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col bg-[var(--color-surface)] border-r border-[var(--color-border)] transition-all duration-300 shrink-0',
          sidebarOpen
            ? 'w-64 translate-x-0'
            : '-translate-x-full w-64 lg:translate-x-0 lg:w-16'
        )}
      >
        <div className="h-16 px-4 flex items-center justify-between border-b border-[var(--color-border)] shrink-0">
          {sidebarOpen && (
            <div className="flex items-center gap-2 min-w-0">
              <ShieldCheck className="w-5 h-5 text-[var(--color-accent)] shrink-0" />
              <span className="text-base font-display font-bold gradient-text truncate">
                Sojib Admin
              </span>
            </div>
          )}
          <button
            type="button"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            className="p-2 rounded-lg text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-border)]/50 transition-colors"
          >
            {sidebarOpen ? <ChevronLeft size={18} /> : <Menu size={18} />}
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3 space-y-1">
          {sidebarLinks.map((link) => {
            const active = location.pathname === link.href;
            return (
              <Link
                key={link.href}
                to={link.href}
                title={link.label}
                className={cn(
                  'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all',
                  active
                    ? 'bg-[var(--color-accent)]/15 text-[var(--color-accent)] border border-[var(--color-accent)]/30'
                    : 'text-[var(--color-muted)] hover:text-[var(--color-text)] hover:bg-[var(--color-surface2)] border border-transparent'
                )}
              >
                <link.icon size={18} className="shrink-0" />
                {sidebarOpen && <span className="truncate">{link.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto p-3 border-t border-[var(--color-border)] space-y-1.5 shrink-0">
          <button
            type="button"
            onClick={closeAdminToSite}
            title="Exit Admin & Back to Portfolio"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-[var(--color-accent)] hover:bg-[var(--color-accent)]/10 w-full transition-all text-left"
          >
            <Home size={18} className="shrink-0" />
            {sidebarOpen && <span>Exit to Portfolio</span>}
          </button>

          <button
            type="button"
            onClick={logout}
            title="Sign Out"
            className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 w-full transition-all text-left"
          >
            <LogOut size={18} className="shrink-0" />
            {sidebarOpen && <span>Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Smart Sticky Top Admin Header Bar */}
        <header className="sticky top-0 z-20 h-16 px-4 md:px-8 border-b border-[var(--color-border)] bg-[var(--color-surface)]/90 backdrop-blur-xl flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden p-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] hover:border-[var(--color-accent)]"
            >
              <Menu size={18} />
            </button>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-mono text-[var(--color-muted)]">
                <span>Admin</span>
                <span>/</span>
                <span className="text-[var(--color-accent)] font-semibold truncate">
                  {currentSection}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)] transition-colors"
            >
              <ExternalLink size={14} />
              <span>Preview Site</span>
            </a>

            <button
              type="button"
              onClick={closeAdminToSite}
              title="Close Admin Panel and return to Portfolio"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-accent)]/40 bg-[var(--color-accent)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--color-accent)] hover:bg-[var(--color-accent)]/20 transition-colors"
            >
              <X size={14} />
              <span>Close Admin</span>
            </button>

            <button
              type="button"
              onClick={logout}
              title="Logout from Admin"
              className="inline-flex items-center gap-1.5 rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-1.5 text-xs font-semibold text-red-300 hover:bg-red-500/20 transition-colors"
            >
              <LogOut size={14} />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 md:p-8 overflow-x-hidden">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
          >
            <Outlet />
          </motion.div>
        </main>
      </div>
    </div>
  );
};
