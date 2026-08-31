const User = require('../models/User');

// @route GET /api/integrations — real status, derived from what's actually stored.
async function getIntegrations(req, res) {
  const u = req.user;
  res.status(200).json({
    connections: {
      github: { connected: !!u.githubUsername, username: u.githubUsername || null },
      leetcode: { connected: !!u.leetcodeUsername, username: u.leetcodeUsername || null },
      linkedin: { connected: !!u.linkedin?.username, username: u.linkedin?.username || null, enabled: u.linkedin?.enabled || false },
      hackerrank: { connected: !!u.hackerrank?.username, username: u.hackerrank?.username || null, enabled: u.hackerrank?.enabled || false },
      codechef: { connected: !!u.codechef?.username, username: u.codechef?.username || null, enabled: u.codechef?.enabled || false },
    },
    privacy: u.privacy,
  });
}

// @route PUT /api/integrations/privacy  { publicProfile, showEmail, showActivity, visibleToRecruiters }
async function updatePrivacy(req, res) {
  const user = await User.findById(req.user._id);
  const fields = ['publicProfile', 'showEmail', 'showActivity', 'visibleToRecruiters'];
  fields.forEach((f) => { if (typeof req.body[f] === 'boolean') user.privacy[f] = req.body[f]; });
  await user.save();
  res.status(200).json({ privacy: user.privacy });
}

// @route DELETE /api/integrations/account — permanent, irreversible.
async function deleteAccount(req, res) {
  await User.findByIdAndDelete(req.user._id);
  res.status(200).json({ message: 'Account and all synced data permanently deleted' });
}

module.exports = { getIntegrations, updatePrivacy, deleteAccount };
