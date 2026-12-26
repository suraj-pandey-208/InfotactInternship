require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/db');
const resolveTenant = require('./middleware/resolveTenant');
const tenantDb = require('./middleware/tenantDb');
const auth = require('./middleware/auth');
const authRoutes = require('./routes/auth');
const projectRoutes = require('./routes/projects');
const userRoutes = require('./routes/users');
const { getActiveCount, closeAllConnections } = require('./config/tenantConnection');

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true, message: 'TenantOS server running' });
});

app.get('/api/tenant/info', resolveTenant, (req, res) => {
  const { name, subdomain, branding } = req.tenant;
  res.json({ name, subdomain, branding });
});

app.get('/api/tenant/db-check', resolveTenant, tenantDb, async (req, res, next) => {
  try {
    await req.db.asPromise();
    await req.db.db.command({ ping: 1 });
    res.json({
      tenant: req.tenant.subdomain,
      dbName: req.db.name,
      connected: req.db.readyState === 1,
      activeTenantConnections: getActiveCount(),
    });
  } catch (err) {
    next(err);
  }
});

// Auth (login/setup public hain, /me ke andar auth laga hai)
app.use('/api/auth', resolveTenant, tenantDb, authRoutes);

// Baaki sab login ke baad: tenant resolve, uska DB, token check, phir route
app.use('/api/projects', resolveTenant, tenantDb, auth, projectRoutes);
app.use('/api/users', resolveTenant, tenantDb, auth, userRoutes);

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

process.on('SIGINT', async () => {
  await closeAllConnections();
  server.close(() => process.exit(0));
});