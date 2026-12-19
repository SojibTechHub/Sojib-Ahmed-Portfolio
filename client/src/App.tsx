import { lazy, Suspense, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { AnimatePresence } from 'framer-motion';
import { ToastContainer } from 'react-toastify';
import { HelmetProvider } from 'react-helmet-async';
import Lenis from 'lenis';
import 'react-toastify/dist/ReactToastify.css';

import { store } from './store/store';
import { useTheme } from './hooks/useTheme';
import { useScrollSpy } from './hooks/useScrollSpy';
import { useProfile } from './hooks/useProfile';
import { ScrollToTop } from './components/common/ScrollToTop';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { SojibAssistant } from './components/ai-assistant/SojibAssistant';
import { Home } from './pages/Home';

const AllProjects = lazy(() => import('./pages/AllProjects').then((m) => ({ default: m.AllProjects })));
const BlogPost = lazy(() => import('./pages/BlogPost').then((m) => ({ default: m.BlogPost })));
const NotFound = lazy(() => import('./pages/NotFound').then((m) => ({ default: m.NotFound })));
const AdminLogin = lazy(() => import('./pages/AdminLogin').then((m) => ({ default: m.AdminLogin })));
const AdminLayout = lazy(() => import('./pages/Admin').then((m) => ({ default: m.AdminLayout })));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard').then((m) => ({ default: m.AdminDashboard })));
const AdminProjects = lazy(() => import('./pages/AdminProjects').then((m) => ({ default: m.AdminProjects })));
const AdminSkills = lazy(() => import('./pages/AdminSkills').then((m) => ({ default: m.AdminSkills })));
const AdminCertificates = lazy(() => import('./pages/AdminCertificates').then((m) => ({ default: m.AdminCertificates })));
const AdminExperience = lazy(() => import('./pages/AdminExperience').then((m) => ({ default: m.AdminExperience })));
const AdminBlog = lazy(() => import('./pages/AdminBlog').then((m) => ({ default: m.AdminBlog })));
const AdminMessages = lazy(() => import('./pages/AdminMessages').then((m) => ({ default: m.AdminMessages })));
const AdminTestimonials = lazy(() => import('./pages/AdminTestimonials').then((m) => ({ default: m.AdminTestimonials })));
const AdminSettings = lazy(() => import('./pages/AdminSettings').then((m) => ({ default: m.AdminSettings })));

const RouteFallback = () => (
  <div className="min-h-[60vh] flex items-center justify-center bg-background text-xs font-mono text-secondary">
    Loading...
  </div>
);

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 300000, retry: 1, refetchOnWindowFocus: false },
  },
});

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

const AppContent = () => {
  useTheme();
  useScrollSpy();
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const lenis = new Lenis({ smoothWheel: true, duration: 1.2 });
    lenisRef.current = lenis;
    (window as Window & { __lenis?: Lenis }).__lenis = lenis;
    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(rafId);
      if ((window as Window & { __lenis?: Lenis }).__lenis === lenis) {
        delete (window as Window & { __lenis?: Lenis }).__lenis;
      }
      lenis.destroy();
    };
  }, []);

  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<PublicLayout />}>
            <Route index element={<Home />} />
            <Route path="projects" element={<AllProjects />} />
            <Route path="blog/:slug" element={<BlogPost />} />
          </Route>
          <Route path="/admin/login" element={<AdminLogin />} />
          <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
            <Route index element={<Navigate to="/admin/dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="projects" element={<AdminProjects />} />
            <Route path="skills" element={<AdminSkills />} />
            <Route path="certificates" element={<AdminCertificates />} />
            <Route path="experience" element={<AdminExperience />} />
            <Route path="blog" element={<AdminBlog />} />
            <Route path="messages" element={<AdminMessages />} />
            <Route path="testimonials" element={<AdminTestimonials />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ToastContainer
        position="bottom-right"
        theme="dark"
        toastClassName="!bg-[var(--color-surface)] !border !border-[var(--color-border)] !text-[var(--color-text)]"
        bodyClassName="!text-sm"
        autoClose={4000}
        hideProgressBar
        closeOnClick
      />
    </>
  );
};

const PublicLayout = () => {
  const { profile } = useProfile();
  return (
    <>
      <Navbar />
      <AnimatePresence mode="wait">
        <Outlet />
      </AnimatePresence>
      <Footer />
      {profile.sectionVisibility.aiAssistant !== false && <SojibAssistant />}
    </>
  );
};

const App = () => (
  <HelmetProvider>
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
          <AppContent />
        </BrowserRouter>
      </QueryClientProvider>
    </Provider>
  </HelmetProvider>
);

export default App;
