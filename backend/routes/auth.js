const { createHash } = require('node:crypto');
const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const rateLimit = require('express-rate-limit');
const User = require('../models/User');
const { verifyToken, requireRole, JWT_SECRET, isAdminRole } = require('../middleware/auth');
const { inMemoryUsers, addUser, findUserByEmail, updateLocalAdminCredentials, saveStore } = require('../store');

// Brute-force protection on login (generous limit for development/testing)
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 60,
  message: { success: false, message: 'Too many authentication attempts. Please try again after a few minutes.' },
  standardHeaders: true,
  legacyHeaders: false
});

function isDBConnected() {
  return mongoose.connection && mongoose.connection.readyState === 1;
}

// Reject previously shipped privileged demo passwords, including on existing installations.
const retiredAdminPasswordHashes = new Set([
  '6f2cb9dd8f4b65e24e1c3f3fa5bc57982349237f11abceacd45bbcb74d621c25',
  '704ec7fbdd7c55fb71d4f3e5c9b0145036b46ca1899750f84d2ad14ecdcfc337',
]);

function canUsePassword(user, password) {
  return user.active !== false && (
    !isAdminRole(user.role) ||
    !retiredAdminPasswordHashes.has(createHash('sha256').update(password).digest('hex'))
  );
}

async function provisionAdmin() {
  if (!isDBConnected()) return;
  const email = process.env.RAXWO_ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.RAXWO_ADMIN_PASSWORD;
  if (!email || !password) return;
  if (password.length < 16 || !canUsePassword({ role: 'super_admin' }, password)) {
    console.warn('[Auth] The configured admin password must be at least 16 characters and unique to this installation.');
    return;
  }
  try {
    if (!await User.exists({ $or: [{ email }, { bootstrapEmail: email }] })) {
      await User.create({ name: 'Raxwo Administrator', email, password, role: 'super_admin', bootstrapEmail: email });
    }
  } catch (err) {
    console.warn('[Auth] Could not provision the configured administrator:', err.message);
  }
}

// User Registration (defaults to 'buyer')
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, phone, company } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, message: 'Name, email, and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // Check if account already exists in persistent store
    const memExisting = findUserByEmail(normalizedEmail);
    if (memExisting) {
      return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
    }

    // 1. If MongoDB is connected, attempt MongoDB registration
    if (isDBConnected()) {
      try {
        const existing = await User.findOne({ email: normalizedEmail }).select('+adminSessionVersion').maxTimeMS(2000);
        if (existing) {
          return res.status(409).json({ success: false, message: 'An account with this email already exists.' });
        }

        const user = new User({
          name: name.trim(),
          email: normalizedEmail,
          password,
          phone,
          company,
          role: 'buyer'
        });

        await user.save();

        // Also persist in local store so it survives MongoDB disconnections
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        addUser({
          id: user._id.toString(),
          _id: user._id.toString(),
          name: user.name,
          email: normalizedEmail,
          password: hashedPassword,
          phone,
          company: company || 'Client Account',
          role: 'buyer'
        });

        const token = jwt.sign(
          { id: user._id.toString(), role: user.role, email: user.email, name: user.name },
          JWT_SECRET,
          { expiresIn: '7d' }
        );

        return res.status(201).json({
          success: true,
          message: 'Account registered successfully',
          token,
          user: {
            id: user._id.toString(),
            name: user.name,
            email: user.email,
            role: user.role,
            company: user.company
          }
        });
      } catch (dbErr) {
        console.warn('[Auth DB Register Warning]:', dbErr.message);
      }
    }

    // 2. Persistent Disk/Store Fallback Registration
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);
    const newUserId = `usr_${Date.now()}`;

    const newUser = {
      id: newUserId,
      _id: newUserId,
      name: name.trim(),
      email: normalizedEmail,
      password: hashedPassword,
      phone: phone || '',
      company: company || 'Client Account',
      role: 'buyer'
    };

    // Save to persistent file on disk
    addUser(newUser);

    const token = jwt.sign(
      { id: newUser.id, role: newUser.role, email: newUser.email, name: newUser.name },
      JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.status(201).json({
      success: true,
      message: 'Account registered successfully',
      token,
      user: {
        id: newUser.id,
        name: newUser.name,
        email: newUser.email,
        role: newUser.role,
        company: newUser.company
      }
    });
  } catch (err) {
    console.error('[Auth Register Error]:', err);
    res.status(500).json({ success: false, message: 'Registration failed due to server error.' });
  }
});

// User Login
router.post('/login', authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body;
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return res.status(400).json({ success: false, message: 'Email and password are required.' });
    }

    const normalizedEmail = email.toLowerCase().trim();

    // 1. If MongoDB is connected, attempt DB lookup
    if (isDBConnected()) {
      try {
        const user = await User.findOne({ email: normalizedEmail }).select('+adminSessionVersion').maxTimeMS(2000);
        if (user) {
          const isMatch = await user.comparePassword(password);
          if (isMatch && canUsePassword(user, password)) {
            const token = jwt.sign(
              { id: user._id.toString(), role: user.role, email: user.email, name: user.name, adminSession: isAdminRole(user.role), accountSource: 'mongo', adminSessionVersion: user.adminSessionVersion ?? 0 },
              JWT_SECRET,
              { expiresIn: isAdminRole(user.role) ? '8h' : '7d' }
            );

            return res.json({
              success: true,
              message: 'Login successful',
              token,
              user: {
                id: user._id.toString(),
                name: user.name,
                email: user.email,
                role: user.role,
                company: user.company
              }
            });
          } else {
            return res.status(401).json({ success: false, message: 'Invalid email or password.' });
          }
        }
      } catch (dbErr) {
        console.warn('[Auth DB Login Warning]:', dbErr.message);
      }
    }

    // 2. Persistent Store Lookup (Immediate & Reliable)
    const memUser = findUserByEmail(normalizedEmail);
    if (!memUser) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const isMatch = await bcrypt.compare(password, memUser.password);
    if (!isMatch || !canUsePassword(memUser, password)) {
      return res.status(401).json({ success: false, message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: memUser.id || memUser._id, role: memUser.role, email: memUser.email, name: memUser.name, adminSession: isAdminRole(memUser.role), accountSource: 'local', adminSessionVersion: memUser.adminSessionVersion ?? 0 },
      JWT_SECRET,
      { expiresIn: isAdminRole(memUser.role) ? '8h' : '7d' }
    );

    res.json({
      success: true,
      message: 'Login successful',
      token,
      user: {
        id: memUser.id || memUser._id,
        name: memUser.name,
        email: memUser.email,
        role: memUser.role,
        company: memUser.company
      }
    });
  } catch (err) {
    console.error('[Auth Login Error]:', err);
    res.status(500).json({ success: false, message: 'Login failed due to server error.' });
  }
});

router.patch('/admin-credentials', verifyToken, requireRole(['super_admin', 'sales_admin']), authLimiter, async (req, res) => {
  const { email, currentPassword, newPassword } = req.body ?? {};
  const reject = (status, message) => res.status(status).json({ success: false, message });
  if (typeof currentPassword !== 'string' || !currentPassword || Buffer.byteLength(currentPassword) > 1024) {
    return reject(400, 'Enter your current password.');
  }
  const nextEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(nextEmail) || nextEmail.length > 254) {
    return reject(400, 'Enter a valid email address.');
  }
  if (newPassword !== undefined && (typeof newPassword !== 'string' || newPassword.length < 16 ||
      Buffer.byteLength(newPassword) > 72 || !newPassword.trim() || !canUsePassword(req.user, newPassword))) {
    return reject(400, 'Use a new password of at least 16 characters and at most 72 UTF-8 bytes.');
  }

  try {
    const mongo = req.user.accountSource === 'mongo';
    const account = mongo
      ? await User.findById(req.user.id).select('+adminSessionVersion +bootstrapEmail').lean().maxTimeMS(2000)
      : inMemoryUsers.find(user => user.id === req.user.id || user._id === req.user.id);
    if (!account || account.active === false || account.role !== req.user.role || account.email !== req.user.email ||
        (account.adminSessionVersion ?? 0) !== (req.user.adminSessionVersion ?? 0)) {
      return reject(401, 'Sign in again to change your credentials.');
    }
    if (!await bcrypt.compare(currentPassword, account.password)) return reject(400, 'Current password is incorrect.');
    if (newPassword !== undefined && await bcrypt.compare(newPassword, account.password)) {
      return reject(400, 'Choose a different password.');
    }
    if (nextEmail === account.email && newPassword === undefined) return reject(400, 'Enter a new email address or password.');

    const localMatch = findUserByEmail(nextEmail);
    if (localMatch && localMatch !== account && nextEmail !== account.email) return reject(409, 'That email address is already in use.');
    if (!mongo && nextEmail !== account.email && isDBConnected() && await User.exists({ email: nextEmail })) {
      return reject(409, 'That email address is already in use.');
    }
    const updates = {
      email: nextEmail,
      adminSessionVersion: (account.adminSessionVersion ?? 0) + 1,
      ...(newPassword !== undefined && { password: await bcrypt.hash(newPassword, 10) }),
    };
    if (mongo) {
      const bootstrapEmail = process.env.RAXWO_ADMIN_EMAIL?.trim().toLowerCase();
      if (bootstrapEmail === account.email && !account.bootstrapEmail) updates.bootstrapEmail = bootstrapEmail;
      const changed = await User.updateOne({
        _id: account._id, email: account.email, password: account.password, role: account.role, active: { $ne: false },
        adminSessionVersion: account.adminSessionVersion ?? { $exists: false },
      }, { $set: updates });
      if (!changed.matchedCount) return reject(409, 'Your account changed. Sign in again and retry.');
    } else {
      const status = updateLocalAdminCredentials(account, updates);
      if (status === 'duplicate') return reject(409, 'That email address is already in use.');
      if (status !== 'saved') return reject(409, 'Your account changed. Sign in again and retry.');
    }

    return res.json({ success: true, message: 'Account updated. Sign in with your updated credentials.' });
  } catch (error) {
    if (error.code === 11000) return reject(409, 'That email address is already in use.');
    return reject(500, 'Could not update your credentials.');
  }
});

// Get Current User Profile
router.get('/me', verifyToken, async (req, res) => {
  try {
    if (isDBConnected()) {
      try {
        const user = await User.findById(req.user.id).select('-password').maxTimeMS(2000);
        if (user) {
          if (user.active === false) return res.status(403).json({ success: false, message: 'Account is inactive.' });
          return res.json({
            success: true,
            user
          });
        }
      } catch (e) {}
    }

    const memUser = inMemoryUsers.find(u => u.id === req.user.id || u._id === req.user.id || u.email === req.user.email);
    if (memUser) {
      if (memUser.active === false) return res.status(403).json({ success: false, message: 'Account is inactive.' });
      const { password, ...safeUser } = memUser;
      return res.json({
        success: true,
        user: safeUser
      });
    }

    res.status(404).json({ success: false, message: 'User not found.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to fetch user profile.' });
  }
});

module.exports = { router, provisionAdmin };
