const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const tenantScope = require('../middleware/tenantScope');
const orgController = require('../controllers/organizationController');

router.use(protect, tenantScope);

router.get('/', orgController.getOrganization);
router.put('/', authorize('Owner'), orgController.updateOrganization);
router.get('/members', orgController.getMembers);
router.post('/members/invite', authorize('Owner', 'Manager'), orgController.inviteMember);
router.delete('/members/:userId', authorize('Owner'), orgController.removeMember);

module.exports = router;