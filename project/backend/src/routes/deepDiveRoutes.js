const express = require('express');
const { getGithubDeepDive } = require('../controllers/deepDiveController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/github/:username', protect, getGithubDeepDive);
module.exports = router;
