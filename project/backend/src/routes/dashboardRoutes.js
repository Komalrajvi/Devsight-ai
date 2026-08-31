const express = require('express');
const { getUnifiedDashboard } = require('../controllers/unifiedDashboardController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/unified', protect, getUnifiedDashboard);
module.exports = router;
