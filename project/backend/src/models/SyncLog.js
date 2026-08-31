const mongoose = require('mongoose');

// The single source of truth for "when was this platform last synced and
// what happened." Nothing else in the app stamps a sync timestamp — every
// screen that shows "last synced" reads it from here, and every entry here
// corresponds to a real fetch attempt that actually happened.
const syncLogSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    platform: { type: String, enum: ['github', 'leetcode', 'linkedin', 'hackerrank', 'codechef'], required: true },
    status: { type: String, enum: ['synced', 'error', 'unavailable', 'needs_auth'], required: true },
    message: { type: String, default: '' },
    syncedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

syncLogSchema.index({ user: 1, platform: 1, syncedAt: -1 });

module.exports = mongoose.model('SyncLog', syncLogSchema);
