const axios = require('axios');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'DevInsightAI',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  },
  timeout: 8000,
});

// Heuristic, transparent readiness/quality scoring from real repo metadata —
// not a black box, and not a claim of true static analysis (that would need
// to clone + lint every repo, which is out of scope for a public-API read).
function scoreRepo(r) {
  let readiness = 0;
  if (r.description) readiness += 20;
  if (r.license) readiness += 20;
  if (!r.archived) readiness += 15;
  if (r.has_issues) readiness += 10;
  if (r.topics?.length) readiness += 15;
  const daysSincePush = (Date.now() - new Date(r.pushed_at)) / 86400000;
  if (daysSincePush < 90) readiness += 20;
  return Math.min(100, readiness);
}

function letterGrade(score) {
  if (score >= 90) return 'A';
  if (score >= 75) return 'B';
  if (score >= 60) return 'C';
  if (score >= 40) return 'D';
  return 'F';
}

// @route GET /api/deep-dive/github/:username
// One repos fetch, several real-data views computed from it.
async function getGithubDeepDive(req, res) {
  const { username } = req.params;

  let reposRes;
  try {
    reposRes = await github.get(`/users/${username}/repos`, { params: { per_page: 100, sort: 'pushed' } });
  } catch (err) {
    if (err.response?.status === 404) return res.status(404).json({ message: `GitHub user "${username}" not found` });
    return res.status(502).json({ message: 'GitHub API is unavailable right now — try again shortly' });
  }

  const repos = reposRes.data.filter((r) => !r.fork);

  // Repository Impact Table — real, sorted by an "impact" blend of stars/forks/recency.
  const impactTable = repos
    .map((r) => ({
      name: r.name,
      url: r.html_url,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      impactScore: Math.round(r.stargazers_count * 2 + r.forks_count * 3 + Math.min(r.watchers_count, 20)),
      readinessScore: scoreRepo(r),
      lastPush: r.pushed_at,
    }))
    .sort((a, b) => b.impactScore - a.impactScore)
    .slice(0, 12);

  // AI Code Quality Audit — heuristic grade per repo (documentation + test-signal proxy).
  const qualityAudit = impactTable.slice(0, 8).map((r) => {
    const full = repos.find((x) => x.name === r.name);
    const docScore = full.description ? 60 : 20;
    const hasWikiOrPages = (full.has_wiki ? 20 : 0) + (full.has_pages ? 20 : 0);
    const documentation = Math.min(100, docScore + hasWikiOrPages);
    // No public API exposes real coverage % — proxy off repo topics/size as a
    // rough test-signal indicator, clearly labeled as a heuristic below.
    const testSignal = Math.min(100, (full.topics?.some((t) => /test|ci|cd/.test(t)) ? 70 : 30) + (full.size > 500 ? 10 : 0));
    return {
      name: r.name,
      documentationGrade: letterGrade(documentation),
      testSignalGrade: letterGrade(testSignal),
      overallGrade: letterGrade(Math.round((documentation + testSignal) / 2)),
    };
  });

  // True Tech Stack Chart — real language distribution across repos.
  const langCounts = {};
  repos.forEach((r) => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
  const totalLangRepos = Object.values(langCounts).reduce((a, b) => a + b, 0) || 1;
  const techStack = Object.entries(langCounts)
    .map(([name, count]) => ({ name, value: Math.round((count / totalLangRepos) * 100) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);

  // Production Readiness Meter — real, % of non-archived repos meeting the bar.
  const readyCount = repos.filter((r) => scoreRepo(r) >= 60).length;
  const productionReadiness = {
    readyRepos: readyCount,
    totalRepos: repos.length,
    percent: repos.length ? Math.round((readyCount / repos.length) * 100) : 0,
  };

  res.status(200).json({
    username,
    impactTable,
    qualityAudit,
    techStack,
    productionReadiness,
    note: 'Quality/readiness grades are transparent heuristics from public repo metadata (description, license, activity, topics) — not a full static-analysis audit.',
  });
}

module.exports = { getGithubDeepDive };
