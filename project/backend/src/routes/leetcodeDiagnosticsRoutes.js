const express = require('express');
const { getLeetcodeDiagnostics } = require('../controllers/leetcodeDiagnosticsController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/:username', protect, getLeetcodeDiagnostics);
module.exports = router;
