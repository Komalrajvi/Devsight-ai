const express = require('express');
const {
  getMatchedJobs, getRecruiterPreview,
  listApplications, createApplication, updateApplication, deleteApplication,
} = require('../controllers/jobsController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, getMatchedJobs);
router.get('/recruiter-preview/:username', getRecruiterPreview);
router.get('/applications', protect, listApplications);
router.post('/applications', protect, createApplication);
router.put('/applications/:id', protect, updateApplication);
router.delete('/applications/:id', protect, deleteApplication);
module.exports = router;
