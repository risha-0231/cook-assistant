// middleware/auth.js
// Protects a route by requiring a valid JWT in the Authorization header.
// If valid, attaches the user's id to req.userId so routes know WHOSE
// data to read/write. If missing or invalid, blocks the request with 401.

const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization; // expected format: "Bearer <token>"

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'No token provided. Log in first.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId; // now every route below can use req.userId
    next(); // token is valid, let the request continue to the actual route
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

module.exports = requireAuth;
