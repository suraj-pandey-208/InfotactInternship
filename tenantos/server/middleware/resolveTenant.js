const { Tenant } = require('../config/db');

const BASE_DOMAIN = process.env.BASE_DOMAIN || 'localhost';

module.exports = async function resolveTenant(req, res, next) {
  try {
  
    const host = (req.headers['x-tenant-host'] || req.hostname || '').split(':')[0];

    let subdomain = null;
    if (host.endsWith(`.${BASE_DOMAIN}`)) {
      subdomain = host.slice(0, -(BASE_DOMAIN.length + 1));
    }

    if (!subdomain || subdomain === 'www') {
      return res.status(400).json({ message: 'Tenant specify nahi hai' });
    }

    const tenant = await Tenant.findOne({ subdomain, isActive: true }).lean();

    if (!tenant) {
      return res.status(404).json({ message: 'Tenant not found' });
    }

    req.tenant = tenant; 
    next();
  } catch (err) {
    next(err);
  }
};