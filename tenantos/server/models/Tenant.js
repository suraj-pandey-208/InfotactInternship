const mongoose = require('mongoose');

// Har company (tenant) ki details master DB me is format me save hongi
const tenantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },   // Company ka naam, jaise "Acme Corp"
    subdomain: {                               // URL ka hissa, jaise "acme"
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    dbUri: { type: String, required: true },  // Is tenant ka apna alag database
    branding: {
      primaryColor: { type: String, default: '#4f46e5' },
      logoUrl: { type: String, default: '' },
    },
    isActive: { type: Boolean, default: true }, // false karne par tenant band ho jayega
  },
  { timestamps: true } // createdAt aur updatedAt apne aap lag jayenge
);

module.exports = tenantSchema;