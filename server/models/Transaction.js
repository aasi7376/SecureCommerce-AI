const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
  tenantId: { type: mongoose.Schema.Types.ObjectId, ref: 'Organization', required: true, index: true },
  transactionId: { type: String, unique: true, required: true },
  customerId: { type: String, required: true },
  amount: { type: Number, required: true },
  currency: { type: String, default: 'USD' },
  status: { type: String, enum: ['pending', 'approved', 'flagged', 'rejected'], default: 'pending', index: true },
  paymentMethod: { type: String },
  ipAddress: { type: String },
  location: { type: String },
  deviceInfo: { type: String },
  fraudScore: { type: Number, default: null },
  isFraud: { type: Boolean, default: false },
  fraudExplanation: { type: Object, default: null },
  metadata: { type: Object },
}, { timestamps: true });

transactionSchema.index({ tenantId: 1, createdAt: -1 });
transactionSchema.index({ tenantId: 1, status: 1 });

module.exports = mongoose.model('Transaction', transactionSchema);