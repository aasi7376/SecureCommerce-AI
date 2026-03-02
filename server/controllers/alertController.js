const Alert = require('../models/Alert');

exports.getAlerts = async (req, res) => {
  try {
    const { page = 1, limit = 20, isRead, severity } = req.query;
    const filter = { tenantId: req.tenantId };
    if (isRead !== undefined) filter.isRead = isRead === 'true';
    if (severity) filter.severity = severity;
    const alerts = await Alert.find(filter)
      .populate('transactionId')
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));
    const total = await Alert.countDocuments(filter);
    res.json({ alerts, total });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.markAsRead = async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.tenantId },
      { isRead: true },
      { new: true }
    );
    if (!alert) return res.status(404).json({ message: 'Alert not found' });
    res.json({ alert });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.resolveAlert = async (req, res) => {
  try {
    const alert = await Alert.findOneAndUpdate(
      { _id: req.params.id, tenantId: req.tenantId },
      { isResolved: true, resolvedBy: req.user._id },
      { new: true }
    );
    if (!alert) return res.status(404).json({ message: 'Alert not found' });
    res.json({ alert });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getUnreadCount = async (req, res) => {
  try {
    const count = await Alert.countDocuments({ tenantId: req.tenantId, isRead: false });
    res.json({ count });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};