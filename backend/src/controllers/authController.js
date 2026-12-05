const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { User } = require('../models');

<<<<<<< HEAD
/**
 * POST /api/auth/register
 * Public signup — always sets role = 'user'.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, address } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const hash = await bcrypt.hash(password, 10);
<<<<<<< HEAD
=======
    // public signup is always a normal user
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const user = await User.create({ name, email, password: hash, address, role: 'user' });

    res.status(201).json({
      message: 'Registration successful.',
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
/**
 * POST /api/auth/login
 * Returns JWT containing id and role.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ where: { email } });
    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({
      token,
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
/**
 * PUT /api/auth/password
 * Change password — requires currentPassword and newPassword.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;

    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const match = await bcrypt.compare(currentPassword, user.password);
    if (!match) {
      return res.status(400).json({ message: 'Current password is incorrect.' });
    }

    user.password = await bcrypt.hash(newPassword, 10);
    await user.save();

    res.json({ message: 'Password changed successfully.' });
  } catch (err) {
    next(err);
  }
};
