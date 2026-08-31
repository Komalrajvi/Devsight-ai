import { Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';
import ProtectedRoute from './components/layout/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import NotFound from './pages/NotFound';

import Insights from './pages/dashboard/Insights';
import Bookmarks from './pages/dashboard/Bookmarks';
import Settings from './pages/dashboard/Settings';

// Platform suite pages — Dashboard is now the real home page (final nav
// redesign); GitHub/LeetCode/LinkedIn live under Platforms, Job Matcher
// under Career.
import UnifiedDashboard from './pages/dashboard/suite/UnifiedDashboard';
import GithubDeepDive from './pages/dashboard/suite/GithubDeepDive';
import LeetcodeDiagnostics from './pages/dashboard/suite/LeetcodeDiagnostics';
import LinkedinAuditor from './pages/dashboard/suite/LinkedinAuditor';
import JobMatcher from './pages/dashboard/suite/JobMatcher';
import IntegrationsHub from './pages/dashboard/suite/IntegrationsHub';

export default function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Route>

      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard — the real home page */}
        <Route index element={<UnifiedDashboard />} />

        {/* Platforms */}
        <Route path="platforms/github" element={<GithubDeepDive />} />
        <Route path="platforms/leetcode" element={<LeetcodeDiagnostics />} />
        <Route path="platforms/linkedin" element={<LinkedinAuditor />} />

        {/* Career */}
        <Route path="career/jobs" element={<JobMatcher />} />

        <Route path="insights" element={<Insights />} />
        <Route path="integrations" element={<IntegrationsHub />} />
        <Route path="settings" element={<Settings />} />

        {/* Kept, real feature — not in the primary nav per the redesigned
            information architecture, but still reachable directly. */}
        <Route path="bookmarks" element={<Bookmarks />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
