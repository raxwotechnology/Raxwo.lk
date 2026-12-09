const { createHash, randomBytes } = require('node:crypto');
const jwt = require('jsonwebtoken');

const configuredSecret = process.env.JWT_SECRET?.trim();
const retiredSecretHash = 'e1b257ce4188b9cc06ec680cf9f54db5b0e1d7de66abe647b5dd468724afe367';
const JWT_SECRET = configuredSecret && createHash('sha256').update(configuredSecret).digest('hex') !== retiredSecretHash
  ? configuredSecret
  : randomBytes(48).toString('hex');

const isAdminRole = (role) => role === 'super_admin' || role === 'sales_admin';

function readToken(token) {
  const user = jwt.verify(token, JWT_SECRET, { algorithms: ['HS256'] });
  if (isAdminRole(user.role) && user.adminSession !== true) throw new Error('Administrative sign-in required.');
  return user;
}

function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({ success: false, message: 'Authentication required. No token provided.' });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
  try {
    req.user = readToken(token);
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

function optionalAuth(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (authHeader) {
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
    try {
      req.user = readToken(token);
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
