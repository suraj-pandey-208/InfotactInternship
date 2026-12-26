const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUserModel } = require('../models/getModels');
const { permissionsFor } = require('../config/permissions');
const auth = require('../middleware/auth');

const router = express.Router();

// Response me password kabhi nahi jayega
const toUser = (u) => ({
  id: u._id,
  name: u.name,
  email: u.email,
  role: u.role,
  permissions: permissionsFor(u.role),
});

function signToken(user, tenant) {
  return jwt.sign(
    { sub: String(user._id), tenantId: String(tenant._id), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES || '1d' }
  );
}

// POST /api/auth/setup -> tenant ka PEHLA admin (sirf tab chalega jab koi user na ho)
router.post('/setup', async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'name, email, password zaroori hain' });
    }
    if (password.length < 8) {
      return res.status(400).json({ message: 'Password kam se kam 8 characters ka ho' });
    }

    const User = getUserModel(req.db);
    if ((await User.countDocuments()) > 0) {
      return res.status(403).json({ message: 'Setup already done' });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, role: 'admin' });
    res.status(201).json({ user: toUser(user) });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/login
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'email aur password zaroori hain' });
    }

    const User = getUserModel(req.db);
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

    // Dono case me same message, taaki pata na chale email exist karta hai ya nahi
    const ok = user && (await bcrypt.compare(password, user.password));
    if (!ok) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    res.json({ token: signToken(user, req.tenant), user: toUser(user) });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me -> token se current user
router.get('/me', auth, async (req, res, next) => {
  try {
    const User = getUserModel(req.db);
    const user = await User.findById(req.user.sub);
    if (!user) return res.status(401).json({ message: 'User not found' });
    res.json({ user: toUser(user) });
  } catch (err) {
    next(err);
  }
});

module.exports = router;