# DevInsight AI — Backend API

Node.js + Express + MongoDB + JWT backend for DevInsight AI.

## Setup

```bash
npm install
cp .env.example .env   # then fill in MONGO_URI and JWT_SECRET
npm run dev             # nodemon, http://localhost:5000
```

Requires a running MongoDB instance (local `mongod`, Docker, or a free
MongoDB Atlas cluster) — point `MONGO_URI` at it.

## Endpoints

| Method | Route                            | Auth | Description |
|--------|-----------------------------------|------|--------------|
| POST   | /api/auth/register                | —    | Create account, returns JWT |
| POST   | /api/auth/login                   | —    | Login, returns JWT |
| GET    | /api/auth/me                      | ✓    | Current user profile |
| PUT    | /api/users/me                     | ✓    | Update core + optional platform settings |
| GET    | /api/stats/github/:username       | —    | Live stats from the real GitHub REST API |
| GET    | /api/stats/leetcode/:username     | —    | Mock LeetCode stats (no official public API) |
| GET    | /api/stats/linkedin/:username     | —    | Mock LinkedIn stats (no public analytics API) |
| GET    | /api/stats/hackerrank/:username   | —    | Mock HackerRank stats (no official public API) |
| GET    | /api/stats/codechef/:username     | —    | Mock CodeChef stats (no official public API) |
| GET    | /api/insights                     | ✓    | Rule-based AI recommendations from the user's GitHub activity |
| GET    | /api/health-score                 | ✓    | Composite Developer Health Score (see below) |
| GET    | /api/health                       | —    | Health check |

## Optional platforms (LinkedIn / HackerRank / CodeChef)

GitHub and LeetCode are core — always part of the analysis once a username
is set. LinkedIn, HackerRank, and CodeChef are **opt-in**: each is stored
on the user as `{ username, enabled }`, and only counts toward analytics
or the Health Score while `enabled` is `true`. Users toggle these from
Settings in the frontend; `PUT /api/users/me` accepts:

```json
{
  "githubUsername": "octocat",
  "leetcodeUsername": "octocat",
  "linkedin": { "username": "octocat", "enabled": true },
  "hackerrank": { "username": "", "enabled": false },
  "codechef": { "username": "octocat", "enabled": true }
}
```

## Developer Health Score

`GET /api/health-score` computes a single 0–100 composite score from
whichever platforms are active for the signed-in user:

- **GitHub** (weight 35) — real data: repos, stars, followers, account age
- **LeetCode** (weight 25) — core once a username is set
- **LinkedIn** (weight 15), **HackerRank** (weight 15), **CodeChef** (weight 10) — only counted if enabled

Weights are renormalized to 100% across whichever platforms are actually
active, so the score stays meaningful whether 2 or 5 platforms are connected.
The response includes a full per-platform `breakdown` for the dashboard's
score bars.

## Notes

- GitHub calls are unauthenticated by default (60 req/hr per IP). Set
  `GITHUB_TOKEN` in `.env` (a scopeless personal access token) to raise
  that to 5,000/hr.
- LeetCode, LinkedIn, HackerRank, and CodeChef have no accessible public
  APIs for this kind of analytics without partner/scraping access, so
  their data is realistic mock data, clearly labeled in every response
  (`note` field). The scoring formulas themselves are real and computed —
  only the underlying inputs are mocked. Swap in real integrations later
  without touching the frontend.
- Passwords are hashed with bcrypt; JWTs expire per `JWT_EXPIRE` (default 7d).
