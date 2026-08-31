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

// @route GET /api/insights
// Rule-based recommendations derived from the signed-in user's connected
// GitHub account. Deterministic and explainable rather than an opaque model.
async function getInsights(req, res) {
  const { githubUsername } = req.user;

  if (!githubUsername) {
    return res.status(400).json({ message: 'Connect a GitHub username in Settings first' });
  }

  let ghUser, repos;
  try {
    const [userRes, reposRes] = await Promise.all([
      github.get(`/users/${githubUsername}`),
      github.get(`/users/${githubUsername}/repos`, { params: { per_page: 100 } }),
    ]);
    ghUser = userRes.data;
    repos = reposRes.data;
  } catch (err) {
    return res.status(404).json({ message: `Could not fetch GitHub data for "${githubUsername}"` });
  }

  const insights = [];
  const staleRepos = repos.filter((r) => {
    const daysSincePush = (Date.now() - new Date(r.pushed_at)) / (1000 * 60 * 60 * 24);
    return daysSincePush > 180;
  });
  const withoutDescription = repos.filter((r) => !r.description);
  const totalStars = repos.reduce((s, r) => s + r.stargazers_count, 0);

  if (staleRepos.length > 0) {
    insights.push({
      title: 'Revisit dormant repositories',
      detail: `${staleRepos.length} of your repos haven't been touched in 6+ months. Archive the ones you've abandoned — it keeps your profile focused for reviewers.`,
    });
  }
  if (withoutDescription.length > 2) {
    insights.push({
      title: 'Add descriptions to your repos',
      detail: `${withoutDescription.length} public repos are missing a description. A one-line summary meaningfully improves discoverability and first impressions.`,
    });
  }
  if (ghUser.public_repos < 5) {
    insights.push({
      title: 'Build in public more often',
      detail: 'Fewer than 5 public repos on record. Shipping small, focused projects regularly is one of the strongest signals for both recruiters and this score.',
    });
  }
  if (totalStars < 5) {
    insights.push({
      title: 'Share your work beyond GitHub',
      detail: 'Low star count usually means low visibility, not low quality. Cross-posting to communities like dev.to or relevant subreddits tends to move this fastest.',
    });
  }
  if (insights.length === 0) {
    insights.push({
      title: "You're in great shape",
      detail: 'No major gaps detected in your current GitHub activity — keep up the consistent shipping cadence.',
    });
  }

  res.status(200).json({ insights });
}

module.exports = { getInsights };
