const { createHash, randomBytes } = require('node:crypto');
const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const store = require('../store');

const configuredSecret = process.env.JWT_SECRET?.trim();
const retiredSecretHash = 'e1b257ce4188b9cc06ec680cf9f54db5b0e1d7de66abe647b5dd468724afe367';
const JWT_SECRET = configuredSecret && createHash('sha256').update(configuredSecret).digest('hex') !== retiredSecretHash
  ? configuredSecret
  : randomBytes(48).toString('hex');

const isAdminRole = (role) => role === 'super_admin' || role === 'sales_admin';

async function readToken(token) {
  const user = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
  if (isAdminRole(user.role)) {
    if (user.adminSession !== true || typeof user.id !== 'string') throw new Error('Administrative sign-in required.');
    let account;
    if (user.accountSource !== 'local' && /^[a-f0-9]{24}$/i.test(user.id) && mongoose.connection.readyState === 1) {
      account = await User.findById(user.id).select('email role active +adminSessionVersion').lean().maxTimeMS(2000);
      if (account) user.accountSource = 'mongo';
    }
    if (!account && user.accountSource !== 'mongo') {
      account = store.inMemoryUsers.find(item => item.id === user.id || item._id === user.id);
      if (account) user.accountSource = 'local';
    }
    if (!account || account.active === false || account.role !== user.role || account.email !== user.email ||
        (account.adminSessionVersion ?? 0) !== (user.adminSessionVersion ?? 0)) throw new Error('Administrative session expired.');
  }
  return user;
}

async function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
  try {
    req.user = await readToken(token);
    next();
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
  }
}

function requireRole(allowedRoles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Authentication required.' });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        message: `Forbidden. Requires one of roles: ${allowedRoles.join(', ')}` 
      });
    }
    next();
  };
}

async function optionalAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (authHeader) {
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    try {
      req.user = await readToken(token);
    } catch (e) {
      // Ignore invalid token for optional auth
    }
  }
  next();
}

module.exports = {
  verifyToken,
  requireRole,
  optionalAuth,
  JWT_SECRET,
  isAdminRole
};
