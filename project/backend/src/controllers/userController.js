const User = require('../models/User');

const OPTIONAL_PLATFORMS = ['linkedin', 'hackerrank', 'codechef'];

// @route PUT /api/users/me
// Core fields (name, githubUsername, leetcodeUsername) are set directly.
// Optional platforms come in as { linkedin: { username, enabled }, ... } —
// the user decides per-platform whether it's part of their analysis.
async function updateMe(req, res) {
  const { githubUsername, leetcodeUsername, name } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  if (githubUsername !== undefined) user.githubUsername = githubUsername.trim();
  if (leetcodeUsername !== undefined) user.leetcodeUsername = leetcodeUsername.trim();
  if (name !== undefined && name.trim()) user.name = name.trim();

  OPTIONAL_PLATFORMS.forEach((key) => {
    const incoming = req.body[key];
    if (incoming !== undefined) {
      user[key] = {
        username: (incoming.username || '').trim(),
        enabled: Boolean(incoming.enabled) && !!(incoming.username || '').trim(),
      };
    }
  });

  await user.save();
  res.status(200).json({ user: user.toSafeObject() });
}

module.exports = { updateMe };
