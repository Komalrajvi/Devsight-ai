const { syncPlatform, latestStatusByPlatform } = require('../services/syncService');

const PLATFORMS = ['github', 'leetcode', 'linkedin', 'hackerrank', 'codechef'];

// @route POST /api/sync/:platform — trigger a real, live sync check right now.
async function triggerSync(req, res) {
  const { platform } = req.params;
  if (!PLATFORMS.includes(platform)) return res.status(400).json({ message: `Unknown platform "${platform}"` });

  const result = await syncPlatform(req.user, platform);
  res.status(200).json({ platform, status: result.status, message: result.message, syncedAt: result.syncedAt });
}

// @route GET /api/sync/status — the latest real sync record per platform.
async function getSyncStatus(req, res) {
  const byPlatform = await latestStatusByPlatform(req.user._id);
  const user = req.user;

  const connected = {
    github: !!user.githubUsername,
    leetcode: !!user.leetcodeUsername,
    linkedin: !!(user.linkedin?.enabled && user.linkedin?.username),
    hackerrank: !!(user.hackerrank?.enabled && user.hackerrank?.username),
    codechef: !!(user.codechef?.enabled && user.codechef?.username),
  };

  const statuses = PLATFORMS.map((p) => {
    const log = byPlatform[p];
    let status;
    if (!connected[p]) status = 'disconnected';
    else if (!log) status = 'connected'; // configured, never synced yet
    else if (log.status === 'error') status = 'error';
    else if (log.status === 'unavailable') status = 'unavailable';
    else if (log.status === 'needs_auth') status = 'needs_auth';
    else status = 'synced';

    return {
      platform: p,
      connected: connected[p],
      status,
      lastSynced: log?.syncedAt || null,
      message: log?.message || null,
    };
  });

  res.status(200).json({ platforms: statuses });
}

module.exports = { triggerSync, getSyncStatus };
