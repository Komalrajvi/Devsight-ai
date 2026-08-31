# DevInsight AI — Full-Stack Project

/frontend  — React (JS) + Vite + Tailwind + Framer Motion + Recharts + React Query
/backend   — Node.js + Express + MongoDB + JWT

## Quick start

```bash
# Terminal 1
cd backend
npm install
cp .env.example .env    # fill in MONGO_URI + JWT_SECRET (+ GITHUB_TOKEN, see below)
npm run dev              # http://localhost:5000

# Terminal 2
cd frontend
npm install
cp .env.example .env     # defaults to http://localhost:5000/api
npm run dev               # http://localhost:5173
```

Then open http://localhost:5173, create an account, go to
Dashboard → Settings, set your GitHub + LeetCode usernames, and optionally
enable LinkedIn/HackerRank/CodeChef.

## Real contribution calendars (GitHub + LeetCode)

The Overview page's contribution heatmap is real, live data:

- **LeetCode** works immediately, no setup.
- **GitHub** requires a `GITHUB_TOKEN` in `backend/.env` (a scopeless
  personal access token: https://github.com/settings/tokens) — GitHub only
  exposes the contribution calendar through its authenticated GraphQL API.

## Recent bug-fix pass

- Frontend now passes a full ESLint audit clean (0 errors, 0 warnings)
- Dashboard had **no navigation at all on mobile** (sidebar is desktop-only)
  — added a bottom tab bar for phones
- Topbar search box could overflow on narrow screens — fixed
- Contribution-calendar platform dropdown didn't close on outside click or
  Escape — fixed
- Backend was missing a `.gitignore` — `.env` (JWT secret, DB creds, GitHub
  token) could have been committed to git by accident — added
- Backend error handler returned a raw 500 with a leaked stack-shaped
  message for validation errors, duplicate emails, and bad tokens — now
  returns correct status codes (400/401/409) with clean, user-facing
  messages
- Removed dead code (unused `as` prop on Button, unused import in NotFound)
