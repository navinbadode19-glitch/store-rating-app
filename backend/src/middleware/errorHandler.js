<<<<<<< HEAD
/**
 * Central error handler. Place at the end of the middleware chain.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error('Unhandled error:', err);

<<<<<<< HEAD
  // Sequelize unique constraint
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
  if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'A record with that value already exists.' });
  }

<<<<<<< HEAD
  // Sequelize validation
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
  if (err.name === 'SequelizeValidationError') {
    const errors = err.errors.map((e) => e.message);
    return res.status(400).json({ message: 'Validation failed', errors });
  }

<<<<<<< HEAD
  const status = err.status || 500;
  const message = err.message || 'Internal server error';
  res.status(status).json({ message });
=======
  res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
};

module.exports = errorHandler;
