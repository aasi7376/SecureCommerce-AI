const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const organizationSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  domain: { type: String },
  plan: { type: String, enum: ['Free', 'Pro', 'Enterprise'], default: 'Free' },
  isActive: { type: Boolean, default: true },
  tenantId: { type: String, unique: true, default: uuidv4 },
  settings: {
    fraudThreshold: { type: Number, default: 0.7 },
    alertEmail: { type: String },
  },
}, { timestamps: true });

module.exports = mongoose.model('Organization', organizationSchema);