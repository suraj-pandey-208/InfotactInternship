require('dotenv').config();
const express = require('express');
const cors = require('cors');
require('./config/db');
const resolveTenant = require('./middleware/resolveTenant');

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

app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Server error' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));