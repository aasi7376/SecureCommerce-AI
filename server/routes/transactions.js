const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const tenantScope = require('../middleware/tenantScope');
const transactionController = require('../controllers/transactionController');

router.use(protect, tenantScope);

router.get('/', transactionController.getTransactions);
router.post('/', transactionController.createTransaction);
router.get('/:id', transactionController.getTransaction);
router.patch('/:id/status', transactionController.updateTransactionStatus);

module.exports = router;