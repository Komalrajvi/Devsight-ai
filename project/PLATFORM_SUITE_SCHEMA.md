# DevInsight AI — Platform Suite: DB Schema & API Reference

Covers everything added for the 7-page suite, updated for the **Real-Time
Production Redesign** pass: the Resume feature has been removed entirely,
and every remaining data source is either real (live API) or explicitly
labeled `unavailable` — nothing is fabricated or seeded.

## Collections

### `users` (existing collection — fields added)
| Field | Type | Notes |
|---|---|---|
| `linkedinSkills` | `[String]` | Self-reported LinkedIn skills. Powers the **Profile Gap Alert** (compared against real GitHub languages). |
| `privacy.publicProfile` | `Boolean` | Default `true`. |
| `privacy.showEmail` | `Boolean` | Default `false`. |
| `privacy.showActivity` | `Boolean` | Default `true`. |
| `privacy.visibleToRecruiters` | `Boolean` | Default `true`. Gates the Recruiter View Preview. |

### `jobs` (new collection)
Real listings, fetched live from Remotive's free public API and cached for
30 minutes so repeated dashboard visits don't re-hit the upstream source.
No seeding — the collection starts empty and fills on first request.

| Field | Type |
|---|---|
| `externalId` | `String` — Remotive's own id, used to de-dupe on refresh |
| `title, company, location` | `String` |
| `remote` | `Boolean` |
| `techStack` | `[String]` — real tags from the Remotive posting |
| `seniority` | `enum: Intern \| Junior \| Mid \| Senior` — parsed from the real title |
| `salary` | `String` — raw salary text if the poster provided one, else empty |
| `applyUrl` | `String` — real application link |
| `source` | `String` — `'remotive'` today; swap/add another job-board API in `fetchLiveJobs()` |
| `description, postedAt, fetchedAt` | `String`, `Date`, `Date` |

### `applications` (new collection — backs the Kanban tracker)
| Field | Type |
|---|---|
| `user` | `ObjectId → users` |
| `job` | `ObjectId → jobs` (optional) |
| `jobTitle, company` | `String` |
| `status` | `enum: saved \| applied \| interviewing \| offer \| rejected` |
| `notes` | `String` |
| `createdAt, updatedAt` | timestamps |

### `synclogs` (new collection — the single source of truth for sync state)
Every platform status shown anywhere in the app (Dashboard's Platform Status
Cards, Integrations) is read from this collection — nothing computes or
displays a "last synced" time any other way.

| Field | Type |
|---|---|
| `user` | `ObjectId → users` |
| `platform` | `enum: github \| leetcode \| linkedin \| hackerrank \| codechef` |
| `status` | `enum: synced \| error \| unavailable \| needs_auth` |
| `message` | `String` — set for anything other than `synced` |
| `syncedAt` | `Date` — real timestamp of the actual check |

A row is written by `syncPlatform()` in `services/syncService.js` every time
a live check actually runs — either from the manual "Sync now" button
(`POST /api/sync/:platform`) or, for GitHub, implicitly whenever the
Dashboard successfully fetches live data. LinkedIn/HackerRank/CodeChef rows
are written with `status: 'unavailable'` since there's no public API to
verify against — this is a deliberate, honest record, not an error being
swallowed.

No new collection was needed for GitHub/LeetCode data itself — it's fetched
live from each platform's API on every request rather than cached.

## New API routes

| Method | Route | Page |
|---|---|---|
| GET | `/api/dashboard/unified` | Dashboard |
| GET | `/api/deep-dive/github/:username` | Platforms → GitHub |
| GET | `/api/leetcode-diagnostics/:username` | Platforms → LeetCode |
| GET | `/api/linkedin-audit` | Platforms → LinkedIn |
| GET | `/api/jobs`, `/recruiter-preview/:username` · CRUD `/api/jobs/applications` | Career → Job Matcher |
| GET | `/api/integrations` · PUT `/privacy` · DELETE `/account` | Integrations |
| GET | `/api/sync/status` · POST `/api/sync/:platform` | Dashboard + Integrations (manual sync) |

The Resume Builder page and its `/api/resume/*` routes have been removed
entirely — no page, no nav entry, no DB fields, no routes.

All routes are mounted in `server.js` alongside the existing routes and use
the same `protect` auth middleware as the rest of the app.

## What's real vs. unavailable (be upfront with users/investors about this)

**Real, live-computed — no fabrication anywhere in this list:**
- GitHub: repos, stars, followers, language distribution, commit-recency
  trend, deep-dive impact/readiness/tech-stack — all straight from the
  GitHub REST API.
- LeetCode: solved-by-difficulty, streak, contest ranking, tag breakdown,
  weakness heatmap, next-problem suggestions — all from LeetCode's public
  (unofficial) GraphQL endpoint.
- Developer Health Score: computed only from platforms that actually
  returned real data; weights are renormalized across just those platforms.
- Job Matcher: real live listings from Remotive, real apply URLs, real
  per-listing salary text when the poster provided one, match score
  computed from real overlap between a job's real tags and the user's real
  GitHub languages.
- Application Tracker: real user-driven CRUD, no automatic status changes.
- LinkedIn Auditor: Profile Gap Alert and AI summary draft are computed
  from real GitHub languages vs. self-reported LinkedIn skills.
- Privacy toggles, account deletion, recruiter preview: real, from the DB.

**Explicitly unavailable — shown as "Unavailable" with an explanation,
never faked:**
- LinkedIn profile analytics (sentiment, engagement, connections) — no
  public API without partner access.
- HackerRank and CodeChef stats — neither has a public API.
- LeetCode "company readiness %" and "complexity efficiency trend" — no
  public API exposes either.
- Aggregate salary benchmarking — no free, reliable public source; each
  job listing shows its own real salary text instead, when available.

**On job data specifically:** scraping LinkedIn or Google directly isn't
done here (against their Terms of Service). Remotive is used because it's
free and requires no API key. A licensed job-board API (Adzuna, JSearch/
RapidAPI, or LinkedIn's official Jobs API via partner access) can be
swapped into `fetchLiveJobs()` in `jobsController.js` with no changes
needed to the frontend or matching logic.

## Job Matcher — filters, freshness, recruiter preview

- `GET /api/jobs` accepts real query-param filters, applied server-side
  against the real Remotive dataset: `location` (substring match),
  `remote` (`true`), `seniority` (`Intern`/`Junior`/`Mid`/`Senior`, parsed
  from the real job title), `keyword` (matches title, company, or tags).
  No filter option is fabricated — every value filtered on came from the
  live listing itself.
- Each job card shows its real `postedAt` as a relative time ("Posted 3
  days ago"), computed client-side from the real timestamp Remotive
  returned — not a synced/fetched time, an actual posting date.
- `GET /api/jobs/recruiter-preview/:username` (spec item #21) now returns
  GitHub username, LeetCode username, LinkedIn username, real
  self-reported skills (`linkedinSkills`), real top GitHub projects (live
  fetch, sorted by stars), and the real composite Developer Health Score
  (reuses `computeHealthScore()` from `healthScoreController.js` — one
  implementation, shared by both the Dashboard and this preview so the
  number is always the same real score). Gated on both `publicProfile`
  AND `visibleToRecruiters` being true; email/activity visibility still
  follow their own toggles. No private data (password, raw email unless
  opted in) is ever included.

## Navigation (redesigned — final information architecture)

- **Dashboard** — now the real home page (`/dashboard`, was the old
  Unified Dashboard suite page). The old `Overview` and `Analytics` pages
  were removed as redundant duplicates (spec item #25): their real data
  (GitHub stats, language distribution, commit trend) already lives on
  Dashboard and the Platforms → GitHub page.
- **Platforms** — collapsible sidebar group: GitHub (`/dashboard/platforms/github`),
  LeetCode (`/dashboard/platforms/leetcode`), LinkedIn (`/dashboard/platforms/linkedin`).
- **Career** — collapsible sidebar group: Job Matcher (`/dashboard/career/jobs`).
- **Insights, Integrations, Settings** — unchanged pages, new top-level
  routes (`/dashboard/insights`, `/dashboard/integrations`, `/dashboard/settings`).
- **Bookmarks** — kept as a real, working feature but dropped from the
  primary nav to match the final architecture; still reachable directly at
  `/dashboard/bookmarks`.
- Desktop: `Sidebar.jsx` — Dashboard, then the Platforms/Career collapsible
  groups, then Insights/Integrations/Settings.
- Mobile: `MobileTabBar.jsx` — 5 tabs (Dashboard, Platforms, Career,
  Integrations, Settings); Dashboard's own quick-nav grid (mobile only)
  reaches every individual Platforms/Career page.

## Real-time sync architecture

- `SyncLog` is the single source of truth for platform sync status — see
  the collection description above.
- `services/syncService.js` has the one real implementation of "check this
  platform live right now" — used by both the manual sync endpoint and
  (for GitHub) implicitly by the Dashboard's own live fetch.
- Dashboard's Platform Status Cards show one of: **Connected** (configured,
  never synced), **Synced** (last real sync succeeded, with a real
  timestamp), **Error** (last real sync failed, with a real message),
  **Unavailable** (LinkedIn/HackerRank/CodeChef — no public API, honestly
  labeled), **Needs authentication** (enabled but no username set), or
  **Not connected**. "Syncing…" is shown client-side only while a manual
  sync request is actually in flight (React Query mutation state) — never
  persisted, since nothing is "mid-sync" at rest.
- Each Platform Status Card has a real "Sync now" button
  (`POST /api/sync/:platform`) that triggers a live check and writes a real
  `SyncLog` row.
