const Transaction = require('../models/Transaction');
const Alert = require('../models/Alert');
const Organization = require('../models/Organization');
const fraudService = require('../services/fraudService');
const { sendFraudAlert } = require('../services/emailService');
const { getRedis } = require('../config/redis');
const { v4: uuidv4 } = require('uuid');

exports.getTransactions = async (req, res) => {
  try {
    const { page = 1, limit = 20, status, startDate, endDate } = req.query;
    const filter = { tenantId: req.tenantId };
    if (status) filter.status = status;
    if (startDate || endDate) {
      filter.createdAt = {};
      if (startDate) filter.createdAt.$gte = new Date(startDate);
      if (endDate) filter.createdAt.$lte = new Date(endDate);
    }
    const transactions = await Transaction.find(filter)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    const total = await Transaction.countDocuments(filter);
    res.json({ transactions, total, page: parseInt(page), pages: Math.ceil(total / limit) });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.createTransaction = async (req, res) => {
  try {
    const txData = { ...req.body, tenantId: req.tenantId, transactionId: uuidv4() };

    // Call ML fraud detection
    const fraudResult = await fraudService.analyzeTransaction(txData);
    txData.fraudScore = fraudResult.score;
    txData.isFraud = fraudResult.isFraud;
    txData.fraudExplanation = fraudResult.explanation;
    txData.status = fraudResult.isFraud ? 'flagged' : 'approved';

    const transaction = await Transaction.create(txData);

    if (fraudResult.isFraud) {
      const severity = fraudResult.score > 0.9 ? 'critical' : 'high';

      // Create alert
      const alert = await Alert.create({
        tenantId: req.tenantId,
        transactionId: transaction._id,
        type: 'fraud',
        severity,
        message: `Fraudulent transaction detected: ${transaction.transactionId} (Score: ${fraudResult.score.toFixed(2)})`,
      });

      // Redis pub/sub for real-time
      try {
        const redis = getRedis();
        await redis.publish(`alerts:${req.tenantId}`, JSON.stringify(alert));
      } catch {
        console.log('Redis publish skipped');
      }

      // Send email alert
      try {
        const org = await Organization.findById(req.tenantId);
        const alertEmail = org?.settings?.alertEmail || req.user?.email;
        if (alertEmail) {
          sendFraudAlert({
            to: alertEmail,
            transactionId: transaction.transactionId,
            amount: transaction.amount,
            fraudScore: fraudResult.score,
            severity,
            customerId: transaction.customerId,
          });
        }
      } catch {
        console.log('Email alert skipped');
      }
    }

    res.status(201).json({ transaction, fraudResult });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({ _id: req.params.id, tenantId: req.tenantId });
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ transaction });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateTransactionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const transaction = await Transaction.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.tenantId },
      { status },
      { new: true }
    );
    if (!transaction) return res.status(404).json({ message: 'Transaction not found' });
    res.json({ transaction });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};