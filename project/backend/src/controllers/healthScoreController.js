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

// Relative importance of each platform when it's part of the analysis.
// GitHub + LeetCode are core (always counted if a username is set).
// LinkedIn / HackerRank / CodeChef only count when the user has opted in
// AND a real score could actually be computed for them.
const WEIGHTS = { github: 35, leetcode: 25, linkedin: 15, hackerrank: 15, codechef: 10 };

const LEETCODE_QUERY = `
  query userStats($username: String!) {
    matchedUser(username: $username) {
      submitStats { acSubmissionNum { difficulty count } }
      userCalendar { streak }
    }
  }
`;

async function scoreGithub(username) {
  const [userRes, reposRes] = await Promise.all([
    github.get(`/users/${username}`),
    github.get(`/users/${username}/repos`, { params: { per_page: 100 } }),
  ]);
  const ghUser = userRes.data;
  const repos = reposRes.data;
  const totalStars = repos.reduce((s, r) => s + (r.stargazers_count || 0), 0);
  const accountAgeYears = Math.max(1, (Date.now() - new Date(ghUser.created_at)) / (1000 * 60 * 60 * 24 * 365));

  const repoScore = Math.min(ghUser.public_repos * 1.5, 30);
  const starScore = Math.min(totalStars * 0.4, 30);
  const followerScore = Math.min(ghUser.followers * 0.3, 20);
  const tenureScore = Math.min(accountAgeYears * 4, 20);
  const score = Math.round(repoScore + starScore + followerScore + tenureScore);

  return { score: Math.min(100, score), detail: { publicRepos: ghUser.public_repos, followers: ghUser.followers, totalStars } };
}

// Real LeetCode data via their public (unofficial) GraphQL endpoint — no auth needed.
async function scoreLeetcode(username) {
  const response = await axios.post(
    'https://leetcode.com/graphql',
    { query: LEETCODE_QUERY, variables: { username } },
    { headers: { 'Content-Type': 'application/json' }, timeout: 10000 }
  );
  const matched = response.data?.data?.matchedUser;
  if (!matched) throw new Error('leetcode-user-not-found');

  const total = matched.submitStats.acSubmissionNum.find((s) => s.difficulty === 'All')?.count || 0;
  const streakDays = matched.userCalendar?.streak || 0;
  const score = Math.min(100, Math.round(total * 0.4 + streakDays * 1.5));
  return { score, detail: { solvedTotal: total, streakDays } };
}

// LinkedIn, HackerRank, and CodeChef have no public API for this kind of
// analytics without partner/paid access — so a real score genuinely cannot
// be computed server-side. Rather than fabricate one, these are marked
// unavailable and excluded from the composite score entirely.
function unavailablePlatform(reason) {
  return { available: false, score: null, detail: null, message: reason };
}

// Computes the full breakdown + composite score for a user. Reused by both
// the /api/health-score route and the Recruiter Preview on Job Matcher, so
// there's one real implementation, not two.
async function computeHealthScore(user) {
  if (!user.githubUsername) return null;

  const breakdown = {};

  try {
    breakdown.github = { ...(await scoreGithub(user.githubUsername)), weight: WEIGHTS.github, available: true };
  } catch (err) {
    const status = err.response?.status;
    const error = status === 404 ? 'not_found' : status === 403 ? 'rate_limited' : 'unavailable';
    return { error };
  }

  if (user.leetcodeUsername) {
    try {
      breakdown.leetcode = { ...(await scoreLeetcode(user.leetcodeUsername)), weight: WEIGHTS.leetcode, available: true };
    } catch {
      breakdown.leetcode = { ...unavailablePlatform("Could not reach LeetCode's API — it is unofficial and occasionally blocks server IPs."), weight: WEIGHTS.leetcode };
    }
  }
  if (user.linkedin?.enabled && user.linkedin?.username) {
    breakdown.linkedin = { ...unavailablePlatform('LinkedIn has no public analytics API without partner access.'), weight: WEIGHTS.linkedin };
  }
  if (user.hackerrank?.enabled && user.hackerrank?.username) {
    breakdown.hackerrank = { ...unavailablePlatform('HackerRank has no official public API.'), weight: WEIGHTS.hackerrank };
  }
  if (user.codechef?.enabled && user.codechef?.username) {
    breakdown.codechef = { ...unavailablePlatform('CodeChef has no first-party public API.'), weight: WEIGHTS.codechef };
  }

  const scoredEntries = Object.entries(breakdown).filter(([, p]) => p.available);
  const activeWeightSum = scoredEntries.reduce((s, [, p]) => s + p.weight, 0);
  const healthScore = activeWeightSum
    ? Math.round(scoredEntries.reduce((sum, [, p]) => sum + (p.score / 100) * (p.weight / activeWeightSum) * 100, 0))
    : 0;

  return {
    healthScore,
    breakdown,
    platformsIncluded: scoredEntries.map(([k]) => k),
    unavailablePlatforms: Object.entries(breakdown).filter(([, p]) => !p.available).map(([k]) => k),
  };
}

// @route GET /api/health-score
// Composite "Developer Health Score" — combines core platforms (GitHub,
// LeetCode) with whichever optional platforms (LinkedIn, HackerRank,
// CodeChef) the signed-in user has enabled in Settings. Weights are
// renormalized to 100% across only the platforms that actually contributed
// a real, computed score.
async function getHealthScore(req, res) {
  const user = req.user;

  if (!user.githubUsername) {
    return res.status(400).json({ message: 'Connect a GitHub username in Settings first' });
  }

  const result = await computeHealthScore(user);
  if (result?.error === 'not_found') return res.status(404).json({ message: `GitHub user "${user.githubUsername}" not found` });
  if (result?.error === 'rate_limited') return res.status(429).json({ message: 'GitHub API rate limit exceeded for this server — try again shortly, or add a GITHUB_TOKEN' });
  if (result?.error) return res.status(502).json({ message: 'GitHub API unavailable' });

  res.status(200).json(result);
}

module.exports = { getHealthScore, computeHealthScore };
