const mongoose = require('mongoose');

// Backs the Application Tracker Kanban on the Job Matcher page.
const applicationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    job: { type: mongoose.Schema.Types.ObjectId, ref: 'Job' },
    jobTitle: { type: String, required: true },
    company: { type: String, required: true },
    status: {
      type: String,
      enum: ['saved', 'applied', 'interviewing', 'offer', 'rejected'],
      default: 'saved',
    },
    notes: { type: String, default: '' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
