const { getTenantConnection } = require('../config/tenantConnection');

// resolveTenant ke BAAD chalna chahiye (kyunki req.tenant wahi set karta hai)
module.exports = function tenantDb(req, res, next) {
  try {
    if (!req.tenant) {
      return res.status(500).json({ message: 'Tenant resolve nahi hua' });
    }

    // Ab is request me req.db = sirf isi tenant ka database
    req.db = getTenantConnection(req.tenant);
    next();
  } catch (err) {
    next(err);
  }
};