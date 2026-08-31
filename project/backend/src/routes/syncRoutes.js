const express = require('express');
const { triggerSync, getSyncStatus } = require('../controllers/syncController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/status', protect, getSyncStatus);
router.post('/:platform', protect, triggerSync);
module.exports = router;
