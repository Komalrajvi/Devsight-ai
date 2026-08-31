const axios = require('axios');
const { latestStatusByPlatform } = require('../services/syncService');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'DevInsightAI' },
  timeout: 8000,
});

const EVENT_LABEL = {
  PushEvent: (e) => `Pushed ${e.payload?.commits?.length || 1} commit(s) to ${e.repo?.name}`,
  PullRequestEvent: (e) => `${e.payload?.action} a pull request on ${e.repo?.name}`,
  IssuesEvent: (e) => `${e.payload?.action} an issue on ${e.repo?.name}`,
  CreateEvent: (e) => `Created ${e.payload?.ref_type} ${e.payload?.ref || ''} on ${e.repo?.name}`.trim(),
  WatchEvent: (e) => `Starred ${e.repo?.name}`,
  ForkEvent: (e) => `Forked ${e.repo?.name}`,
};

const PLATFORM_LABEL = { github: 'GitHub', leetcode: 'LeetCode', linkedin: 'LinkedIn', hackerrank: 'HackerRank', codechef: 'CodeChef' };

// @route GET /api/dashboard/unified — Page 1 widgets in one call.
async function getUnifiedDashboard(req, res) {
  const user = req.user;

  let activityFeed = [];
  let skillMatrix = [];

  if (user.githubUsername) {
    try {
      const [eventsRes, reposRes] = await Promise.all([
        github.get(`/users/${user.githubUsername}/events/public`, { params: { per_page: 15 } }),
        github.get(`/users/${user.githubUsername}/repos`, { params: { per_page: 100 } }),
      ]);

      // Unified Activity Feed — real, from GitHub's public events API.
      activityFeed = eventsRes.data
        .filter((e) => EVENT_LABEL[e.type])
        .slice(0, 10)
        .map((e) => ({ source: 'github', label: EVENT_LABEL[e.type](e), at: e.created_at }));

      // Skill Matrix Wheel — real language spread, normalized to a 0-100 radius per axis.
      const langCounts = {};
      reposRes.data.forEach((r) => { if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1; });
      const max = Math.max(1, ...Object.values(langCounts));
      skillMatrix = Object.entries(langCounts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 6)
        .map(([skill, count]) => ({ skill, value: Math.round((count / max) * 100) }));
    } catch { /* leave empty; frontend shows empty state. The SyncLog-backed
      status below is unaffected by this — dashboard fetches don't write
      sync records, only /api/sync/:platform does (single source of truth). */ }
  }

  // Platform Status Cards — read from SyncLog, the single source of truth
  // for sync state. Nothing here is fabricated: connected/status/lastSynced
  // all come straight from the DB or from what's actually configured.
  const byPlatform = await latestStatusByPlatform(user._id);
  const connected = {
    github: !!user.githubUsername,
    leetcode: !!user.leetcodeUsername,
    linkedin: !!(user.linkedin?.enabled && user.linkedin?.username),
    hackerrank: !!(user.hackerrank?.enabled && user.hackerrank?.username),
    codechef: !!(user.codechef?.enabled && user.codechef?.username),
  };

  const platformStatus = Object.keys(PLATFORM_LABEL).map((key) => {
    const log = byPlatform[key];
    let status;
    if (!connected[key]) status = 'disconnected';
    else if (!log) status = 'connected'; // configured, never synced yet
    else status = log.status === 'synced' ? 'synced' : log.status; // error | unavailable | needs_auth

    return {
      platform: PLATFORM_LABEL[key],
      key,
      connected: connected[key],
      status,
      lastSynced: log?.syncedAt || null,
      message: log?.message || null,
    };
  });

  res.status(200).json({ platformStatus, activityFeed, skillMatrix });
}

module.exports = { getUnifiedDashboard };
