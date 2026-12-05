<<<<<<< HEAD
/**
 * Returns middleware that validates req.body against a Joi schema.
 */
const validate = (schema) => {
  return (req, res, next) => {
    const { error } = schema.validate(req.body, { abortEarly: false });
    if (error) {
      const errors = error.details.map((d) => d.message);
      return res.status(400).json({ message: 'Validation failed', errors });
    }
    next();
  };
=======
const validate = (schema) => (req, res, next) => {
  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const errors = error.details.map((d) => d.message);
    return res.status(400).json({ message: 'Validation failed', errors });
  }
  next();
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
};

module.exports = validate;
