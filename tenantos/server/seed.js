require('dotenv').config();
const { Tenant, masterConn } = require('./config/db');


async function seed() {
  try {
    await Tenant.deleteMany({}); 

    await Tenant.create([
      {
        name: 'Acme Corp',
        subdomain: 'acme',
        dbUri: 'mongodb://127.0.0.1:27017/tenant_acme',
        branding: { primaryColor: '#e11d48', logoUrl: 'https://placehold.co/160x48/e11d48/ffffff?text=ACME' },

      },
      {
        name: 'Globex',
        subdomain: 'globex',
        dbUri: 'mongodb://127.0.0.1:27017/tenant_globex',
        branding: { primaryColor: '#0ea5e9', logoUrl: 'https://placehold.co/160x48/0ea5e9/ffffff?text=GLOBEX' },
      },
    ]);

    console.log('Seed done: acme, globex');
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await masterConn.close(); 
  }
}

seed();