const axios = require('axios');
const User = require('../models/User');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'DevInsightAI' },
  timeout: 8000,
});

// @route GET /api/linkedin-audit
// (protected — uses the logged-in user's stored githubUsername + linkedinSkills)
async function getLinkedinAudit(req, res) {
  const user = req.user;

  let realLanguages = [];
  if (user.githubUsername) {
    try {
      const reposRes = await github.get(`/users/${user.githubUsername}/repos`, { params: { per_page: 100 } });
      const langCounts = {};
      reposRes.data.forEach((r) => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
      realLanguages = Object.entries(langCounts).sort((a, b) => b[1] - a[1]).map(([l]) => l);
    } catch {
      realLanguages = [];
    }
  }

  // Profile Gap Alert — real: languages you actually use on GitHub that aren't
  // listed among your LinkedIn skills.
  const linkedinSkills = (user.linkedinSkills || []).map((s) => s.toLowerCase());
  const gaps = realLanguages.filter((l) => !linkedinSkills.includes(l.toLowerCase())).slice(0, 6);

  // AI Summary Draft — real: built from actual username + top real languages.
  const topThree = realLanguages.slice(0, 3).join(', ') || 'software development';
  const summaryDraft = `${user.name} is a developer building with ${topThree}. Actively shipping open-source work on GitHub` +
    (realLanguages.length ? ` with a focus on ${realLanguages[0]}.` : '.') +
    ' Open to opportunities where hands-on engineering and continuous learning matter.';

  // Keyword Optimization — real: suggests your unused real languages as keywords,
  // plus generic recruiter-facing terms.
  const keywordSuggestions = [...gaps, 'full-stack', 'API design', 'CI/CD', 'system design'].slice(0, 8);

  res.status(200).json({
    gaps,
    summaryDraft,
    keywordSuggestions,
    unavailable: [
      { feature: 'sentimentTrend', message: 'LinkedIn has no public analytics API without partner access.' },
      { feature: 'engagement', message: 'LinkedIn has no public analytics API without partner access.' },
    ],
    note: 'Profile Gap Alert, the AI summary draft, and keyword suggestions are computed from your real GitHub languages.',
  });
}

module.exports = { getLinkedinAudit };
