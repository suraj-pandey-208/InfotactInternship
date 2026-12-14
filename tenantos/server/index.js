require('dotenv').config(); // .env ki values load karta hai (sabse pehle)
const express = require('express');
const cors = require('cors');
require('./config/db'); // import karte hi master DB connect ho jayega

const app = express();

app.use(cors({ origin: true, credentials: true })); // frontend ko API use karne deta hai
app.use(express.json());                            // JSON body padhne ke liye

// Test route: server chal raha hai ya nahi
app.get('/health', (req, res) => {
  res.json({ ok: true, message: 'TenantOS server running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));