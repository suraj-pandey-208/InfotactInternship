const jwt = require('jsonwebtoken');

// resolveTenant ke BAAD chalna chahiye
module.exports = function auth(req, res, next) {
  const header = req.headers.authorization || '';
  const token = header.startsWith('Bearer ') ? header.slice(7) : null;

  if (!token) {
    return res.status(401).json({ message: 'Token missing' });
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);

    // Sabse zaroori check: token kisi aur tenant ka to nahi?
    if (payload.tenantId !== String(req.tenant._id)) {
      return res.status(403).json({ message: 'Token is for a different tenant' });
    }

    req.user = payload; // { sub, tenantId, role }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token' });
  }
};