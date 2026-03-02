const Transaction = require('../models/Transaction');

exports.getSummary = async (req, res) => {
  try {
    const tenantId = req.tenantId;
    const [total, flagged, approved, rejected] = await Promise.all([
      Transaction.countDocuments({ tenantId }),
      Transaction.countDocuments({ tenantId, status: 'flagged' }),
      Transaction.countDocuments({ tenantId, status: 'approved' }),
      Transaction.countDocuments({ tenantId, status: 'rejected' }),
    ]);
    const totalAmountResult = await Transaction.aggregate([
      { $match: { tenantId, status: 'approved' } },
      { $group: { _id: null, total: { $sum: '$amount' } } },
    ]);
    res.json({ total, flagged, approved, rejected, totalAmount: totalAmountResult[0]?.total || 0 });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getFraudTrends = async (req, res) => {
  try {
    const trends = await Transaction.aggregate([
      { $match: { tenantId: req.tenantId } },
      { $group: {
        _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
        total: { $sum: 1 },
        fraud: { $sum: { $cond: ['$isFraud', 1, 0] } }
      }},
      { $sort: { _id: 1 } },
      { $limit: 30 },
    ]);
    res.json({ trends });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getRiskHeatmap = async (req, res) => {
  try {
    const heatmap = await Transaction.aggregate([
      { $match: { tenantId: req.tenantId } },
      { $group: { _id: '$location', avgRisk: { $avg: '$fraudScore' }, count: { $sum: 1 } } },
      { $sort: { avgRisk: -1 } },
    ]);
    res.json({ heatmap });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getTopRisks = async (req, res) => {
  try {
    const risks = await Transaction.find({ tenantId: req.tenantId, isFraud: true })
      .sort({ fraudScore: -1 })
      .limit(10);
    res.json({ risks });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.downloadReport = async (req, res) => {
  res.json({ message: 'Report generation coming soon', data: [] });
};