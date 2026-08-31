const express = require('express');
const { getIntegrations, updatePrivacy, deleteAccount } = require('../controllers/integrationsController');
const { protect } = require('../middleware/auth');
const router = express.Router();
router.get('/', protect, getIntegrations);
router.put('/privacy', protect, updatePrivacy);
router.delete('/account', protect, deleteAccount);
module.exports = router;
