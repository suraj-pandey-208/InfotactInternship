const mongoose = require('mongoose');

// Cache: "acme" -> acme ka connection, "globex" -> globex ka connection
const connections = new Map();

function getTenantConnection(tenant) {
  // Pehle se bana hua hai to wahi return karo (pooling ka main idea)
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

// Server band hone par saare connections band karo
async function closeAllConnections() {
  for (const conn of connections.values()) {
    await conn.close();
  }
  connections.clear();
}

module.exports = { getTenantConnection, getActiveCount, closeAllConnections };