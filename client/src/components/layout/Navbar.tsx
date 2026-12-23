import { useEffect, useCallback, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowUpRight, FileText, ShieldCheck } from 'lucide-react';
import { RootState } from '../../store/store';
import { setScrolled, toggleMobileMenu, setMobileMenu, setActiveSection } from '../../store/uiSlice';
import { useProfile } from '../../hooks/useProfile';
import { lockScrollSpyTemporarily } from '../../hooks/useScrollSpy';
import { NAV_LINKS } from '../../utils/constants';
import { SectionVisibility } from '../../types';
import { cn, scrollToSection } from '../../utils/helpers';

export const Navbar = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const navigate = useNavigate();
  const { isScrolled, showMobileMenu, activeSection } = useSelector((s: RootState) => s.ui);
  const { profile } = useProfile();

  const visibleLinks = NAV_LINKS.filter((link) => {
    const id = link.href.replace('#', '');
    if (id === 'hero') return true;
    const key = id as keyof SectionVisibility;
    return profile.sectionVisibility[key] !== false;
  });

  const activeLinkLabel =
    visibleLinks.find((item) => item.href.replace('#', '') === activeSection)?.label || 'Home';

  const isAdminAuthenticated =
    typeof window !== 'undefined' && Boolean(localStorage.getItem('adminToken'));

  const handleAdminClick = useCallback(() => {
    dispatch(setMobileMenu(false));
    navigate(isAdminAuthenticated ? '/admin/dashboard' : '/admin/login');
  }, [dispatch, isAdminAuthenticated, navigate]);

  const lastScrolledRef = useRef<boolean | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 24;
      if (lastScrolledRef.current !== next) {
        lastScrolledRef.current = next;
        dispatch(setScrolled(next));
      }
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [dispatch]);

  const handleNavClick = useCallback(
    (href: string) => {
      const targetId = href.replace(/^#/, '');
      dispatch(setMobileMenu(false));
      dispatch(setActiveSection(targetId));
      lockScrollSpyTemporarily(950);

      if (location.pathname !== '/') {
        navigate('/', { state: { scrollTo: href } });
        return;
      }
      scrollToSection(href);
    },
    [dispatch, location.pathname, navigate]
  );

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-[100] w-full transition-colors duration-200',
          isScrolled
            ? 'border-b border-border/80 bg-[#040912]/95 shadow-[0_8px_30px_rgba(2,6,14,0.75)]'
            : 'border-b border-white/[0.08] bg-[#040912]/95'
        )}
      >
        <div className="mx-auto flex h-16 w-full max-w-[1440px] items-center justify-between gap-2 px-3 sm:h-[72px] sm:px-6 lg:px-8">
          {/* Left: Profile Avatar + Name & Role */}
          <button
            type="button"
            onClick={() => handleNavClick('#hero')}
            aria-label={`${profile.name} - home`}
            className="group flex min-w-0 flex-1 lg:flex-none items-center gap-2 sm:gap-2.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <div className="relative h-9 w-9 sm:h-10 sm:w-10 shrink-0 overflow-hidden rounded-xl border border-accent/40 bg-surface p-[1px] shadow-glow">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt={profile.name}
                  className="h-full w-full rounded-[10px] object-cover object-top"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center rounded-[10px] bg-surface-muted text-xs font-bold text-accent">
                  {profile.name.slice(0, 2).toUpperCase()}
                </div>
              )}
            </div>
            <div className="flex min-w-0 flex-col justify-center">
              <div className="flex items-center gap-1.5 truncate text-[13px] sm:text-[15px] font-bold leading-tight text-primary group-hover:text-accent transition-colors">
                <span className="truncate">{profile.name}</span>
                <span className="h-2 w-2 shrink-0 rounded-full bg-accent shadow-[0_0_8px_rgb(var(--accent))] animate-pulse" />
              </div>
              <div className="truncate text-[10px] sm:text-[11px] font-mono text-secondary-muted mt-0.5">
                <span className="lg:hidden text-accent font-semibold">{activeLinkLabel}</span>
                <span className="lg:hidden"> · </span>
                <span>{profile.role}</span>
              </div>
            </div>
          </button>

          {/* Center: Desktop Nav Links Pill */}
          <nav
            aria-label="Main navigation"
            className="hidden lg:flex items-center gap-0.5 rounded-full border border-border/80 bg-[#081529]/95 px-2.5 py-1.5"
          >
            {visibleLinks.map((item) => {
              const sectionId = item.href.replace('#', '');
              const active = activeSection === sectionId;

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  aria-current={active ? 'page' : undefined}
                  className={cn(
                    'relative whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-semibold leading-none transition-all',
                    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent',
                    active
                      ? 'bg-accent-solid text-accent-text shadow-glow'
                      : 'text-secondary hover:text-primary hover:bg-white/[0.04]'
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Active Section Pill (Mobile) + Hire Me + Resume + Mobile Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label={`Current section: ${activeLinkLabel}. Open navigation menu`}
              className="hidden min-[430px]:inline-flex lg:hidden h-9 shrink-0 items-center gap-1.5 rounded-xl border border-accent/35 bg-accent/10 px-2.5 text-[11px] font-semibold text-accent transition-colors hover:bg-accent/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span>{activeLinkLabel}</span>
            </button>

            <button
              type="button"
              onClick={handleAdminClick}
              aria-label={isAdminAuthenticated ? 'Open Admin Control Center' : 'Admin Login'}
              title={isAdminAuthenticated ? 'Open Admin Control Center' : 'Admin Login'}
              className={cn(
                'hidden sm:inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border px-2.5 text-xs font-medium transition-colors',
                isAdminAuthenticated
                  ? 'border-emerald-400/40 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20'
                  : 'border-border bg-surface text-secondary hover:border-accent/50 hover:text-accent'
              )}
            >
              <ShieldCheck className="h-3.5 w-3.5 text-accent" />
              <span className="hidden xl:inline">{isAdminAuthenticated ? 'Admin Panel' : 'Admin'}</span>
            </button>

            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="hidden md:inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl border border-accent/40 bg-accent-subtle/60 px-3 text-xs font-semibold text-accent transition-colors hover:border-accent hover:bg-accent/20"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
              <span>Hire Me</span>
            </button>

            <a
              href={profile.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-[linear-gradient(180deg,#3b9bff_0%,#1565e8_100%)] px-2.5 sm:px-3.5 text-[11px] sm:text-xs font-semibold text-[#031024] shadow-[0_8px_24px_-10px_rgba(59,130,246,0.85)] hover:brightness-110 transition-all"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>Resume</span>
              <ArrowUpRight className="hidden sm:inline h-3 w-3" />
            </a>

            <button
              type="button"
              onClick={() => dispatch(toggleMobileMenu())}
              aria-label={showMobileMenu ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={showMobileMenu}
              className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-surface text-primary transition-colors hover:border-accent/50 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent lg:hidden"
            >
              {showMobileMenu ? <X className="h-4 w-4 text-accent" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Header Spacer */}
      <div className="h-16 sm:h-[72px] w-full shrink-0" aria-hidden="true" />

      {/* Mobile Navigation Drawer (Sibling outside header so backdrop-filter does NOT trap position:fixed!) */}
      {showMobileMenu && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          className="fixed inset-x-0 top-16 sm:top-[72px] bottom-0 z-[110] overflow-y-auto overscroll-contain bg-[#040912]/95 backdrop-blur-2xl border-t border-border flex flex-col justify-between p-5 lg:hidden"
        >
          <nav className="flex flex-col gap-2">
            {visibleLinks.map((item) => {
              const sectionId = item.href.replace('#', '');
              const isActive = activeSection === sectionId;

              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => handleNavClick(item.href)}
                  className={cn(
                    'flex items-center justify-between px-4 py-3.5 rounded-xl text-left text-base font-medium transition-colors border',
                    isActive
                      ? 'bg-surface-elevated/90 text-accent border-accent/40 font-semibold'
                      : 'bg-surface/80 text-secondary hover:text-primary hover:bg-surface border-border/60'
                  )}
                >
                  <span>{item.label}</span>
                  {isActive && <span className="h-2 w-2 rounded-full bg-accent" />}
                </button>
              );
            })}
          </nav>

          <div className="pt-5 mt-5 border-t border-border flex flex-col gap-3">
            <a
              href={profile.resumeViewUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => dispatch(setMobileMenu(false))}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-accent/40 bg-surface text-primary font-semibold text-sm"
            >
              <FileText className="w-4 h-4 text-accent" />
              <span>View Resume</span>
            </a>
            <button
              type="button"
              onClick={() => handleNavClick('#contact')}
              className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-accent-solid text-accent-text font-semibold shadow-glow text-sm"
            >
              <span>Hire Me / Contact</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleAdminClick}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-border bg-surface/80 text-secondary hover:text-accent hover:border-accent/40 font-medium text-xs transition-colors"
            >
              <ShieldCheck className="w-4 h-4 text-accent" />
              <span>{isAdminAuthenticated ? 'Open Admin Control Center' : 'Admin Login / Control Center'}</span>
            </button>
          </div>
        </div>
      )}
    </>
  );
};
