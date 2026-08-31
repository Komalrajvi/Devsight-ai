const axios = require('axios');
const Job = require('../models/Job');
const Application = require('../models/Application');
const User = require('../models/User');
const { computeHealthScore } = require('./healthScoreController');

const github = axios.create({
  baseURL: 'https://api.github.com',
  headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'DevInsightAI' },
  timeout: 8000,
});

const remotive = axios.create({
  baseURL: 'https://remotive.com/api',
  timeout: 10000,
});

async function realUserProfile(user) {
  let languages = [];
  if (user.githubUsername) {
    try {
      const r = await github.get(`/users/${user.githubUsername}/repos`, { params: { per_page: 100 } });
      const counts = {};
      r.data.forEach((repo) => { if (repo.language) counts[repo.language] = (counts[repo.language] || 0) + 1; });
      languages = Object.keys(counts);
    } catch { /* ignore */ }
  }
  return { languages };
}

// Real, live job listings from Remotive's free public API (no key required).
// Cached in Mongo for a short window so repeated dashboard visits don't
// hammer the upstream API — every record is a real posting with a real
// company, a real apply URL, and Remotive's own tags (used for skill match).
const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

async function fetchLiveJobs() {
  const recent = await Job.find({ source: 'remotive' }).sort({ postedAt: -1 }).limit(50).lean();
  const freshEnough = recent.length > 0 && (Date.now() - new Date(recent[0].fetchedAt || recent[0].createdAt).getTime()) < CACHE_TTL_MS;
  if (freshEnough) return recent;

  let response;
  try {
    response = await remotive.get('/remote-jobs', { params: { category: 'software-dev', limit: 50 } });
  } catch (err) {
    // Upstream unavailable — fall back to whatever's cached, even if stale,
    // rather than fabricating listings.
    if (recent.length > 0) return recent;
    throw err;
  }

  const jobs = (response.data?.jobs || []).map((j) => ({
    externalId: String(j.id),
    title: j.title,
    company: j.company_name,
    location: j.candidate_required_location || 'Remote',
    remote: true,
    techStack: Array.isArray(j.tags) ? j.tags : [],
    seniority: /senior|staff|lead|principal/i.test(j.title) ? 'Senior' : /junior|intern|entry/i.test(j.title) ? 'Junior' : 'Mid',
    salary: j.salary || '',
    applyUrl: j.url,
    source: 'remotive',
    description: (j.description || '').replace(/<[^>]+>/g, '').slice(0, 500),
    postedAt: j.publication_date ? new Date(j.publication_date) : new Date(),
    fetchedAt: new Date(),
  }));

  await Promise.all(jobs.map((j) =>
    Job.findOneAndUpdate({ source: 'remotive', externalId: j.externalId }, j, { upsert: true, new: true })
  ));

  return Job.find({ source: 'remotive' }).sort({ postedAt: -1 }).limit(50).lean();
}

// @route GET /api/jobs — real listings from Remotive, ranked against the
// logged-in user's real GitHub languages. Supports real filters via query
// params: location, remote, seniority, keyword. No seeded/sample data.
async function getMatchedJobs(req, res) {
  const profile = await realUserProfile(req.user);

  let jobs;
  try {
    jobs = await fetchLiveJobs();
  } catch (err) {
    return res.status(502).json({ message: 'Remotive job API is unavailable right now — try again shortly.' });
  }

  const { location, remote, seniority, keyword } = req.query;

  if (location) jobs = jobs.filter((j) => j.location?.toLowerCase().includes(location.toLowerCase()));
  if (remote === 'true') jobs = jobs.filter((j) => j.remote);
  if (seniority) jobs = jobs.filter((j) => j.seniority === seniority);
  if (keyword) {
    const k = keyword.toLowerCase();
    jobs = jobs.filter((j) =>
      j.title?.toLowerCase().includes(k) ||
      j.company?.toLowerCase().includes(k) ||
      (j.techStack || []).some((t) => t.toLowerCase().includes(k))
    );
  }

  const matched = jobs.map((j) => {
    const overlap = (j.techStack || []).filter((t) => profile.languages.some((l) => l.toLowerCase() === t.toLowerCase()));
    const matchScore = j.techStack?.length ? Math.round((overlap.length / j.techStack.length) * 100) : 0;
    return { ...j, matchScore, overlappingSkills: overlap };
  }).sort((a, b) => b.matchScore - a.matchScore);

  res.status(200).json({
    jobs: matched,
    filtersApplied: { location: location || null, remote: remote === 'true' || null, seniority: seniority || null, keyword: keyword || null },
    note: 'Live remote listings from Remotive. Match score is computed from real overlap between each job\'s tags and your real GitHub languages.',
  });
}

// @route GET /api/jobs/recruiter-preview/:username — what an anonymous
// recruiter would see, respecting the user's real privacy toggles. Includes
// GitHub, LeetCode, LinkedIn skills, top real projects, and health score —
// nothing private, nothing fabricated.
async function getRecruiterPreview(req, res) {
  const user = await User.findOne({ githubUsername: req.params.username });
  if (!user) return res.status(404).json({ message: 'No public profile for that username' });
  if (!user.privacy?.publicProfile || !user.privacy?.visibleToRecruiters) {
    return res.status(403).json({ message: 'This developer has opted out of recruiter visibility' });
  }

  let topProjects = [];
  try {
    const r = await github.get(`/users/${user.githubUsername}/repos`, { params: { per_page: 100, sort: 'updated' } });
    topProjects = [...r.data]
      .sort((a, b) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5)
      .map((repo) => ({ name: repo.name, url: repo.html_url, stars: repo.stargazers_count, language: repo.language }));
  } catch { /* GitHub unreachable — omit projects, don't fabricate */ }

  let healthScore = null;
  try {
    const result = await computeHealthScore(user);
    if (result && !result.error) healthScore = result.healthScore;
  } catch { /* leave null rather than fabricate */ }

  res.status(200).json({
    name: user.name,
    email: user.privacy.showEmail ? user.email : null,
    githubUsername: user.githubUsername,
    leetcodeUsername: user.leetcodeUsername || null,
    linkedinUsername: user.linkedin?.enabled ? user.linkedin.username : null,
    skills: user.linkedinSkills || [],
    topProjects,
    healthScore,
    activityVisible: user.privacy.showActivity,
  });
}

// --- Application Tracker Kanban (real CRUD) ---

async function listApplications(req, res) {
  const apps = await Application.find({ user: req.user._id }).sort({ updatedAt: -1 });
  res.status(200).json({ applications: apps });
}

async function createApplication(req, res) {
  const { jobTitle, company, status, notes, job } = req.body;
  if (!jobTitle || !company) return res.status(400).json({ message: 'jobTitle and company are required' });
  const app = await Application.create({ user: req.user._id, jobTitle, company, status: status || 'saved', notes: notes || '', job });
  res.status(201).json({ application: app });
}

async function updateApplication(req, res) {
  const app = await Application.findOne({ _id: req.params.id, user: req.user._id });
  if (!app) return res.status(404).json({ message: 'Application not found' });
  ['status', 'notes', 'jobTitle', 'company'].forEach((f) => { if (req.body[f] !== undefined) app[f] = req.body[f]; });
  await app.save();
  res.status(200).json({ application: app });
}

async function deleteApplication(req, res) {
  const app = await Application.findOneAndDelete({ _id: req.params.id, user: req.user._id });
  if (!app) return res.status(404).json({ message: 'Application not found' });
  res.status(200).json({ message: 'Deleted' });
}

module.exports = {
  getMatchedJobs, getRecruiterPreview,
  listApplications, createApplication, updateApplication, deleteApplication,
};
