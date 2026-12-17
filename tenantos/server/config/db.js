const mongoose = require('mongoose');
const tenantSchema = require('../models/Tenant');


const masterConn = mongoose.createConnection(process.env.MASTER_DB_URI);

masterConn.on('connected', () => console.log('Master DB connected'));
masterConn.on('error', (err) => console.error('Master DB error:', err.message));

const Tenant = masterConn.model('Tenant', tenantSchema);

module.exports = { masterConn, Tenant };
