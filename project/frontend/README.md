# DevInsight AI — Frontend

React (JavaScript, no TypeScript) + Vite + Tailwind + Framer Motion + Recharts +
React Query + React Hook Form + React Hot Toast + Axios + React Router.

## Setup

```bash
npm install
cp .env.example .env   # points at the backend, defaults to http://localhost:5000/api
npm run dev             # http://localhost:5173
```

Requires the backend (`../devinsight-backend`) running for auth, settings,
and AI insights. The GitHub stats card on the dashboard hits the backend,
which in turn hits the real, live GitHub API — no backend running means no data.

## Structure

```
src/
  components/   ui/ (Button, Card, Skeleton, CountUp, Loader)
                layout/ (Navbar, Footer, Sidebar, Topbar, ProtectedRoute)
                landing/ (Hero, Features, Pricing, FAQ, etc.)
                dashboard/ (StatCard, charts, heatmap, insights list)
  layouts/      MainLayout, DashboardLayout
  pages/        Landing, auth/(Login, Register), dashboard/(Overview, Analytics, Insights, Bookmarks, Settings)
  hooks/        useAuth, useCountUp, useScrollSpy
  context/      AuthContext (JWT stored in localStorage)
  services/     api.js (axios instance), authService.js, statsService.js
  animations/   Framer Motion variants
  constants/, config/
```

## What's real vs. mock

- **Real**: auth (register/login/JWT), protected routes, GitHub stats
  (live from the GitHub REST API via the backend), AI insights (rule-based,
  computed from your actual GitHub data), settings, bookmarks (localStorage).
- **Mock**: LeetCode stats (no official public API exists), landing page
  testimonials/trust numbers.
