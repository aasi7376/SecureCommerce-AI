const Organization = require('../models/Organization');
const User = require('../models/User');

exports.getOrganization = async (req, res) => {
  try {
    const org = await Organization.findById(req.tenantId);
    res.json({ organization: org });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.updateOrganization = async (req, res) => {
  try {
    const org = await Organization.findByIdAndUpdate(req.tenantId, req.body, { new: true });
    res.json({ organization: org });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getMembers = async (req, res) => {
  try {
    const members = await User.find({ organizationId: req.tenantId }).select('-password');
    res.json({ members });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.inviteMember = async (req, res) => {
  res.json({ message: 'Invite sent (simulation)' });
};

exports.removeMember = async (req, res) => {
  try {
    await User.findOneAndUpdate(
      { _id: req.params.userId, organizationId: req.tenantId },
      { isActive: false }
    );
    res.json({ message: 'Member removed' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};