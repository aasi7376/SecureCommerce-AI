const express = require('express');
const router = express.Router();
const { protect, authorize } = require('../middleware/auth');
const tenantScope = require('../middleware/tenantScope');
const analyticsController = require('../controllers/analyticsController');

router.use(protect, tenantScope);

router.get('/summary', analyticsController.getSummary);
router.get('/fraud-trends', analyticsController.getFraudTrends);
router.get('/risk-heatmap', analyticsController.getRiskHeatmap);
router.get('/top-risks', analyticsController.getTopRisks);
router.get('/report', authorize('Owner', 'Manager'), analyticsController.downloadReport);

module.exports = router;