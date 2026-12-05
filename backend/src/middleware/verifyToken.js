const jwt = require('jsonwebtoken');

<<<<<<< HEAD
/**
 * Verifies the JWT from the Authorization header.
 * Attaches { id, role } to req.user on success.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
const verifyToken = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access denied. No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = { id: decoded.id, role: decoded.role };
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired token.' });
  }
};

module.exports = verifyToken;
