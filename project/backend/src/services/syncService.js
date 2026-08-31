const axios = require('axios');
const SyncLog = require('../models/SyncLog');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: {
    Accept: 'application/vnd.github+json',
    'User-Agent': 'DevInsightAI',
    ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
  },
  timeout: 8000,
});

async function log(userId, platform, status, message = '') {
  return SyncLog.create({ user: userId, platform, status, message });
}

// Performs one real, live check against a platform's actual API and writes
// a real SyncLog row for it. Returns { status, message, syncedAt }.
// This is the ONLY place in the app that decides sync status — the
// dashboard and the manual "Sync now" button both call this, so there's no
// second, divergent implementation to drift out of sync (pun intended).
async function syncPlatform(user, platform) {
  if (platform === 'github') {
    if (!user.githubUsername) return log(user._id, 'github', 'needs_auth', 'No GitHub username set in Settings.');
    try {
      await github.get(`/users/${user.githubUsername}`);
      return log(user._id, 'github', 'synced');
    } catch (err) {
      const msg = err.response?.status === 404
        ? `GitHub user "${user.githubUsername}" not found.`
        : err.response?.status === 403
          ? 'GitHub API rate limit exceeded for this server.'
          : 'GitHub API unreachable.';
      return log(user._id, 'github', 'error', msg);
    }
  }

  if (platform === 'leetcode') {
    if (!user.leetcodeUsername) return log(user._id, 'leetcode', 'needs_auth', 'No LeetCode username set in Settings.');
    try {
      const r = await axios.post(
        'https://leetcode.com/graphql',
        { query: 'query($u:String!){matchedUser(username:$u){username}}', variables: { u: user.leetcodeUsername } },
        { headers: { 'Content-Type': 'application/json' }, timeout: 10000 }
      );
      if (!r.data?.data?.matchedUser) return log(user._id, 'leetcode', 'error', `LeetCode user "${user.leetcodeUsername}" not found.`);
      return log(user._id, 'leetcode', 'synced');
    } catch {
      return log(user._id, 'leetcode', 'error', "Could not reach LeetCode's API — it occasionally blocks server IPs.");
    }
  }

  // LinkedIn / HackerRank / CodeChef: no public API exists to actually
  // verify or pull data, so a real "synced" state is never possible today.
  // Report that honestly instead of pretending a sync happened.
  const label = { linkedin: 'LinkedIn', hackerrank: 'HackerRank', codechef: 'CodeChef' }[platform];
  const field = user[platform];
  if (!field?.enabled || !field?.username) return log(user._id, platform, 'needs_auth', `${label} isn't enabled with a username in Settings.`);
  return log(user._id, platform, 'unavailable', `${label} has no public API — nothing to sync yet.`);
}

async function latestStatusByPlatform(userId) {
  const platforms = ['github', 'leetcode', 'linkedin', 'hackerrank', 'codechef'];
  const results = await Promise.all(
    platforms.map((p) => SyncLog.findOne({ user: userId, platform: p }).sort({ syncedAt: -1 }).lean())
  );
  return Object.fromEntries(platforms.map((p, i) => [p, results[i]]));
}

module.exports = { syncPlatform, latestStatusByPlatform };
