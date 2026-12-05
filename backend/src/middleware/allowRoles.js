<<<<<<< HEAD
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
=======
// use after verifyToken
const allowRoles = (...roles) => (req, res, next) => {
  if (!req.user || !roles.includes(req.user.role)) {
    return res.status(403).json({ message: 'Access denied. Insufficient permissions.' });
  }
  next();
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
};

module.exports = allowRoles;
