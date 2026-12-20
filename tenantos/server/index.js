require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/db');
const resolveTenant = require('./middleware/resolveTenant');
const tenantDb = require('./middleware/tenantDb');
const projectRoutes = require('./routes/projects');
const { getActiveCount, closeAllConnections } = require('./config/tenantConnection');

const app = express();

app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ ok: true, message: 'TenantOS server running' });
});

// Week 1: tenant ki public info
app.get('/api/tenant/info', resolveTenant, (req, res) => {
  const { name, subdomain, branding } = req.tenant;
  res.json({ name, subdomain, branding });
});

// Week 2 Day 1: tenant DB connection check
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

// Week 2 Day 2: tenant-scoped routes
// Order zaroori hai: pehle tenant resolve, phir uska DB, phir route
app.use('/api/projects', resolveTenant, tenantDb, projectRoutes);

// Global error handler (hamesha routes ke baad)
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