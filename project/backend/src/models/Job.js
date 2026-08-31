const mongoose = require('mongoose');

// Real job listings, fetched live from a job-board API (currently Remotive's
// free public API) and cached here so repeated requests don't hammer the
// upstream source. Nothing here is seeded or fabricated — every row maps to
// a real posting with a real company and a real apply URL.
const jobSchema = new mongoose.Schema(
  {
    externalId: { type: String }, // the source API's own id, for de-duping on refresh
    title: { type: String, required: true },
    company: { type: String, required: true },
    location: { type: String, default: 'Remote' },
    remote: { type: Boolean, default: true },
    techStack: { type: [String], default: [] }, // real tags from the source posting
    seniority: { type: String, enum: ['Intern', 'Junior', 'Mid', 'Senior'], default: 'Mid' },
    salary: { type: String, default: '' }, // raw salary text from the source, when the poster provided one
    applyUrl: { type: String, required: true },
    source: { type: String, default: 'remotive' }, // e.g. 'remotive'
    description: { type: String, default: '' },
    postedAt: { type: Date, default: Date.now },
    fetchedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

jobSchema.index({ source: 1, externalId: 1 }, { unique: true, sparse: true });

module.exports = mongoose.model('Job', jobSchema);
