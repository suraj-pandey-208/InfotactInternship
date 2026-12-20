const mongoose = require('mongoose');

const connections = new Map();

function getTenantConnection(tenant) {
  if (connections.has(tenant.subdomain)) {
    return connections.get(tenant.subdomain);
  }

  console.log(`Connecting to tenant DB: ${tenant.subdomain}`);

  const conn = mongoose.createConnection(tenant.dbUri, {
    maxPoolSize: 10,                 
    serverSelectionTimeoutMS: 5000,  
  });

  conn.on('error', (err) => {
    console.error(`Tenant DB error (${tenant.subdomain}):`, err.message);
  });

  connections.set(tenant.subdomain, conn);
  return conn;
}

function getActiveCount() {
  return connections.size;
}

async function closeAllConnections() {
  for (const conn of connections.values()) {
    await conn.close();
  }
  connections.clear();
}

module.exports = { getTenantConnection, getActiveCount, closeAllConnections };