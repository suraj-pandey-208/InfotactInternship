const express = require('express');
const bcrypt = require('bcryptjs');
const { getUserModel } = require('../models/getModels');
const requirePermission = require('../middleware/requirePermission');
const { ROLES } = require('../config/permissions');

const router = express.Router();

// GET /api/users -> is tenant ke saare users (password ke bina)
router.get('/', requirePermission('user:read'), async (req, res, next) => {
  try {
    const User = getUserModel(req.db);
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    next(err);
  }
});

// POST /api/users -> naya user banao aur role do
router.post('/', requirePermission('user:create'), async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, password zaroori hain' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password kam se kam 8 characters ka ho' });
    }
    if (role && !ROLES.includes(role)) {
      return res.status(400).json({ message: `role in me se ho: ${ROLES.join(', ')}` });
    }

    const User = getUserModel(req.db);
    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role: role || 'viewer' });

    res.status(201).json({ id: user._id, name: user.name, email: user.email, role: user.role });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({ message: 'Ye email pehle se registered hai' });
    }
    next(err);
  }
});

module.exports = router;