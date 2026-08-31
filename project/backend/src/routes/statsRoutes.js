const express = require('express');
const {
  getGithubStats, getLeetcodeStats, getLinkedinStats, getHackerrankStats, getCodechefStats,
  getGithubContributions, getLeetcodeCalendar,
} = require('../controllers/statsController');

const router = express.Router();

router.get('/github/:username', getGithubStats);
router.get('/github/:username/contributions', getGithubContributions);
router.get('/leetcode/:username', getLeetcodeStats);
router.get('/leetcode/:username/calendar', getLeetcodeCalendar);
router.get('/linkedin/:username', getLinkedinStats);
router.get('/hackerrank/:username', getHackerrankStats);
router.get('/codechef/:username', getCodechefStats);

module.exports = router;
