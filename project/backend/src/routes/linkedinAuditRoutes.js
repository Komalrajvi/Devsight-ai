const express = require('express');
const { getLinkedinAudit } = require('../controllers/linkedinAuditController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, getLinkedinAudit);
module.exports = router;
