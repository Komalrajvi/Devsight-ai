const express = require('express');
const { getHealthScore } = require('../controllers/healthScoreController');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, getHealthScore);

module.exports = router;
