const mongoose = require('mongoose');
const tenantSchema = require('../models/Tenant');

// Master DB ka alag connection.
// Isme sirf tenants ki list rehti hai (kaunsa subdomain kaunsa tenant hai).
const masterConn = mongoose.createConnection(process.env.MASTER_DB_URI);

masterConn.on('connected', () => console.log('Master DB connected'));
masterConn.on('error', (err) => console.error('Master DB error:', err.message));

// Tenant model ko master DB se jod diya
const Tenant = masterConn.model('Tenant', tenantSchema);

module.exports = { masterConn, Tenant };