const mongoose = require('mongoose');

// Ye schema sirf structure batata hai.
// Model har tenant ke apne connection (req.db) par banega.
const projectSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    status: {
      type: String,
      enum: ['active', 'completed', 'on-hold'],
      default: 'active',
    },
  },
  { timestamps: true }
);

module.exports = projectSchema;