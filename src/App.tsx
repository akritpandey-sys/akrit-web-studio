import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { Toaster } from './components/ui/sonner';

const LandingPage = lazy(() => import('./pages/LandingPage'));
const AuthPage = lazy(() => import('./pages/AuthPage'));
const OnboardingPage = lazy(() => import('./pages/OnboardingPage'));
const DashboardPage = lazy(() => import('./pages/DashboardPage'));
const AdminDashboard = lazy(() => import('./pages/AdminDashboard'));
const AnalyticsPage = lazy(() => import('./pages/admin/AnalyticsPage'));
const DeploymentsPage = lazy(() => import('./pages/admin/DeploymentsPage'));
const BlueprintsPage = lazy(() => import('./pages/admin/BlueprintsPage'));
const UsersPage = lazy(() => import('./pages/admin/UsersPage'));
const SupportPage = lazy(() => import('./pages/admin/SupportPage'));
const AlertsPage = lazy(() => import('./pages/admin/AlertsPage'));
const SettingsPage = lazy(() => import('./pages/admin/SettingsPage'));
const AISolutionsPage = lazy(() => import('./pages/AISolutionsPage'));
const TemplatesPage = lazy(() => import('./pages/TemplatesPage'));
const PricingPage = lazy(() => import('./pages/PricingPage'));
const PreviewPage = lazy(() => import('./pages/PreviewPage'));

const ProtectedRoute: React.FC<{ children: React.ReactNode; requireAdmin?: boolean }> = ({ children, requireAdmin }) => {
  const { user, profile, loading, isAdmin } = useAuth();

  if (loading) return <div className="h-screen w-screen flex items-center justify-center bg-black text-white font-black uppercase tracking-[0.5em] italic italic">NEURAL SYNC IN PROGRESS...</div>;
  if (!user) return <Navigate to="/auth" />;
  if (requireAdmin && !isAdmin) return <Navigate to="/dashboard" />;
  if (!profile?.onboardingCompleted && window.location.pathname !== '/onboarding' && window.location.pathname !== '/admin') return <Navigate to="/onboarding" />;

  return <>{children}</>;
};

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <Suspense fallback={<div className="h-screen w-screen flex items-center justify-center bg-black text-white font-black uppercase tracking-[0.5em] italic italic animate-pulse">INITIATING AKRIT CORE...</div>}>
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/ai-solutions" element={<AISolutionsPage />} />
            <Route path="/templates" element={<TemplatesPage />} />
            <Route path="/pricing" element={<PricingPage />} />
            <Route path="/preview/:slug" element={<PreviewPage />} />
            <Route path="/onboarding" element={<ProtectedRoute><OnboardingPage /></ProtectedRoute>} />
            <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute requireAdmin><AnalyticsPage /></ProtectedRoute>} />
            <Route path="/admin/analytics" element={<ProtectedRoute requireAdmin><AnalyticsPage /></ProtectedRoute>} />
            <Route path="/admin/deployments" element={<ProtectedRoute requireAdmin><DeploymentsPage /></ProtectedRoute>} />
            <Route path="/admin/blueprints" element={<ProtectedRoute requireAdmin><BlueprintsPage /></ProtectedRoute>} />
            <Route path="/admin/users" element={<ProtectedRoute requireAdmin><UsersPage /></ProtectedRoute>} />
            <Route path="/admin/support" element={<ProtectedRoute requireAdmin><SupportPage /></ProtectedRoute>} />
            <Route path="/admin/alerts" element={<ProtectedRoute requireAdmin><AlertsPage /></ProtectedRoute>} />
            <Route path="/admin/settings" element={<ProtectedRoute requireAdmin><SettingsPage /></ProtectedRoute>} />
          </Routes>
        </Suspense>
        <Toaster theme="dark" position="bottom-right" />
      </AuthProvider>
    </Router>
  );
}
