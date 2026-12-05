// Validation rules matching the backend Joi schemas
export const PASSWORD_REGEX = /^(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,16}$/;

export const validateName = (name) => {
  if (!name || !name.trim()) return 'Name is required';
  if (name.length > 60) return 'Name must be at most 60 characters';
  return '';
};

export const validateEmail = (email) => {
  if (!email) return 'Email is required';
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) return 'Invalid email format';
  return '';
};

export const validatePassword = (password) => {
  if (!password) return 'Password is required';
  if (!PASSWORD_REGEX.test(password)) {
    return 'Password must be 8-16 chars with at least one uppercase and one special character';
  }
  return '';
};

export const validateAddress = (address) => {
  if (address && address.length > 400) return 'Address must be at most 400 characters';
  return '';
};

export const validateRating = (rating) => {
  const n = parseInt(rating, 10);
  if (isNaN(n) || n < 1 || n > 5) return 'Rating must be between 1 and 5';
  return '';
};

/**
 * Validates a full form object and returns an errors object.
 * Fields: { name, email, password, address }
 */
export const validateForm = (fields) => {
  const errors = {};
  if ('name' in fields) errors.name = validateName(fields.name);
  if ('email' in fields) errors.email = validateEmail(fields.email);
  if ('password' in fields) errors.password = validatePassword(fields.password);
  if ('address' in fields) errors.address = validateAddress(fields.address);
  // Remove empty error strings
  Object.keys(errors).forEach((k) => {
    if (!errors[k]) delete errors[k];
  });
  return errors;
};
