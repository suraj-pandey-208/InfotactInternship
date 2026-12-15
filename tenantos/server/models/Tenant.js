const mongoose = require('mongoose');

const tenantSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },   
    subdomain: {                               
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    dbUri: { type: String, required: true },  
    branding: {
      primaryColor: { type: String, default: '#4f46e5' },
      logoUrl: { type: String, default: '' },
    },
    isActive: { type: Boolean, default: true }, 
  },
  { timestamps: true } 
);

module.exports = tenantSchema;