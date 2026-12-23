import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider } from 'react-redux';
import { ToastContainer } from 'react-toastify';
import { HelmetProvider } from 'react-helmet-async';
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
    queries: { staleTime: 300000, retry: 0, refetchOnWindowFocus: false },
  },
});

const withSuspense = (node: React.ReactNode) => (
  <Suspense fallback={<RouteFallback />}>{node}</Suspense>
);

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const token = localStorage.getItem('adminToken');
  if (!token) return <Navigate to="/admin/login" replace />;
  return <>{children}</>;
};

const AppContent = () => {
  useTheme();
  useScrollSpy();

  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="projects" element={withSuspense(<AllProjects />)} />
          <Route path="blog/:slug" element={withSuspense(<BlogPost />)} />
        </Route>
        <Route path="/admin/login" element={withSuspense(<AdminLogin />)} />
        <Route path="/admin" element={<ProtectedRoute>{withSuspense(<AdminLayout />)}</ProtectedRoute>}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={withSuspense(<AdminDashboard />)} />
          <Route path="projects" element={withSuspense(<AdminProjects />)} />
          <Route path="skills" element={withSuspense(<AdminSkills />)} />
          <Route path="certificates" element={withSuspense(<AdminCertificates />)} />
          <Route path="experience" element={withSuspense(<AdminExperience />)} />
          <Route path="blog" element={withSuspense(<AdminBlog />)} />
          <Route path="messages" element={withSuspense(<AdminMessages />)} />
          <Route path="testimonials" element={withSuspense(<AdminTestimonials />)} />
          <Route path="settings" element={withSuspense(<AdminSettings />)} />
        </Route>
        <Route path="*" element={withSuspense(<NotFound />)} />
      </Routes>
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
      <Outlet />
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
