const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true, select: false }, // query me default nahi aayega
    role: { type: String, enum: ['admin', 'manager', 'viewer'], default: 'viewer' },
  },
  { timestamps: true }
);

module.exports = userSchema;