const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const tenantScope = require('../middleware/tenantScope');
const alertController = require('../controllers/alertController');

router.use(protect, tenantScope);

router.get('/', alertController.getAlerts);
router.get('/unread/count', alertController.getUnreadCount);
router.patch('/:id/read', alertController.markAsRead);
router.patch('/:id/resolve', alertController.resolveAlert);

module.exports = router;