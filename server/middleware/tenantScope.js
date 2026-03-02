const tenantScope = (req, res, next) => {
  if (!req.user?.organizationId) {
    return res.status(400).json({ message: 'No organization context found' });
  }
  req.tenantId = req.user.organizationId;
  next();
};

module.exports = tenantScope;