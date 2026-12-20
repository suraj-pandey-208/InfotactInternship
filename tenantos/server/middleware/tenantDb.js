const { getTenantConnection } = require('../config/tenantConnection');

module.exports = function tenantDb(req, res, next) {
  try {
    if (!req.tenant) {
      return res.status(500).json({ message: 'Tenant resolve nahi hua' });
    }

    req.db = getTenantConnection(req.tenant);
    next();
  } catch (err) {
    next(err);
  }
};