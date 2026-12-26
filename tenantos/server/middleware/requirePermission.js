const { permissionsFor } = require('../config/permissions');

// Use: router.post('/', requirePermission('project:create'), handler)
// auth middleware ke BAAD chalna chahiye (req.user wahi set karta hai)
module.exports = function requirePermission(permission) {
  return (req, res, next) => {
    const allowed = permissionsFor(req.user.role);

    if (!allowed.includes(permission)) {
      return res.status(403).json({ message: `Permission denied: ${permission}` });
    }
    next();
  };
};