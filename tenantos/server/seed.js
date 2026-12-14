require('dotenv').config();
const { Tenant, masterConn } = require('./config/db');

// 2 test companies banata hai
async function seed() {
  try {
    await Tenant.deleteMany({}); // purana data saaf

    await Tenant.create([
      {
        name: 'Acme Corp',
        subdomain: 'acme',
        dbUri: 'mongodb://127.0.0.1:27017/tenant_acme',
        branding: { primaryColor: '#e11d48' },
      },
      {
        name: 'Globex',
        subdomain: 'globex',
        dbUri: 'mongodb://127.0.0.1:27017/tenant_globex',
        branding: { primaryColor: '#0ea5e9' },
      },
    ]);

    console.log('Seed done: acme, globex');
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await masterConn.close(); // kaam khatam, connection band
  }
}

seed();