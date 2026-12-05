/**
 * Returns middleware that only allows the specified roles.
 * Must be used AFTER verifyToken.
 *
 * @param  {...string} roles - e.g. 'admin', 'user', 'owner'
 */
const allowRoles = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
    }
    next();
  };
};

module.exports = allowRoles;
