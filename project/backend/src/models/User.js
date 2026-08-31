const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

// A connectable platform the user can optionally enable from Settings.
// GitHub + LeetCode are core (always analyzed, no enable flag needed).
// LinkedIn / HackerRank / CodeChef are opt-in: stored but only counted
// toward analytics / health score while `enabled` is true.
const optionalPlatformSchema = new mongoose.Schema(
  {
    username: { type: String, default: '', trim: true },
    enabled: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Enter a valid email'],
    },
    password: { type: String, required: [true, 'Password is required'], minlength: 6, select: false },

    // Core platforms — always part of analysis once a username is set.
    githubUsername: { type: String, default: '' },
    leetcodeUsername: { type: String, default: '' },

    // Optional platforms — user chooses to add or remove these.
    linkedin: { type: optionalPlatformSchema, default: () => ({}) },
    hackerrank: { type: optionalPlatformSchema, default: () => ({}) },
    codechef: { type: optionalPlatformSchema, default: () => ({}) },

    role: { type: String, enum: ['user', 'admin'], default: 'user' },

    // --- Added for the 7-page platform suite (Job Matcher / Integrations) ---
    // Freeform skills the user has listed on LinkedIn — used only to power the
    // Profile Gap Alert (compares this list against real GitHub languages).
    linkedinSkills: { type: [String], default: [] },
    privacy: {
      publicProfile: { type: Boolean, default: true },
      showEmail: { type: Boolean, default: false },
      showActivity: { type: Boolean, default: true },
      visibleToRecruiters: { type: Boolean, default: true },
    },
  },
  { timestamps: true }
);

userSchema.pre('save', async function hashPassword() {
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

userSchema.methods.comparePassword = function comparePassword(candidate) {
  return bcrypt.compare(candidate, this.password);
};

userSchema.methods.toSafeObject = function toSafeObject() {
  return {
    id: this._id,
    name: this.name,
    email: this.email,
    githubUsername: this.githubUsername,
    leetcodeUsername: this.leetcodeUsername,
    linkedin: this.linkedin,
    hackerrank: this.hackerrank,
    codechef: this.codechef,
    role: this.role,
    linkedinSkills: this.linkedinSkills,
    privacy: this.privacy,
    createdAt: this.createdAt,
  };
};

module.exports = mongoose.model('User', userSchema);
