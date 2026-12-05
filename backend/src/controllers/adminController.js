const { Op, fn, col, literal } = require('sequelize');
const bcrypt = require('bcryptjs');
const { User, Store, Rating } = require('../models');
<<<<<<< HEAD

// ── Helpers ───────────────────────────────────────────────────
=======
const { roundAverage } = require('../utils/rating');

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
function buildWhere(query, fields) {
  const where = {};
  fields.forEach((f) => {
    if (query[f]) {
      where[f] = { [Op.like]: `%${query[f]}%` };
    }
  });
  return where;
}

<<<<<<< HEAD
function buildOrder(query, allowed) {
  const sortBy = allowed.includes(query.sortBy) ? query.sortBy : allowed[0];
  const order = query.order === 'desc' ? 'DESC' : 'ASC';
  return [[sortBy, order]];
}

// ── Dashboard ─────────────────────────────────────────────────
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.dashboard = async (req, res, next) => {
  try {
    const totalUsers = await User.count();
    const totalStores = await Store.count();
    const totalRatings = await Rating.count();
    res.json({ totalUsers, totalStores, totalRatings });
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
// ── Users ─────────────────────────────────────────────────────
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.addUser = async (req, res, next) => {
  try {
    const { name, email, password, address, role } = req.body;

    const existing = await User.findOne({ where: { email } });
    if (existing) {
      return res.status(409).json({ message: 'Email already registered.' });
    }

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hash, address, role });

    res.status(201).json({
      message: 'User created.',
      user: { id: user.id, name: user.name, email: user.email, role: user.role },
    });
  } catch (err) {
    next(err);
  }
};

exports.listUsers = async (req, res, next) => {
  try {
<<<<<<< HEAD
    const where = buildWhere(req.query, ['name', 'email', 'address', 'role']);

    // If role filter is exact match
    if (req.query.role && ['admin', 'user', 'owner'].includes(req.query.role)) {
      where.role = req.query.role;
    }

    const order = buildOrder(req.query, ['name', 'email', 'address', 'role', 'created_at']);

    const users = await User.findAll({
      where,
      order,
=======
    const where = buildWhere(req.query, ['name', 'email', 'address']);

    // a valid role is matched exactly, anything else falls back to LIKE
    const { role } = req.query;
    if (role) {
      where.role = ['admin', 'user', 'owner'].includes(role)
        ? role
        : { [Op.like]: `%${role}%` };
    }

    const sortColumns = ['name', 'email', 'address', 'role', 'created_at'];
    const sortBy = sortColumns.includes(req.query.sortBy) ? req.query.sortBy : 'name';
    const order = req.query.order === 'desc' ? 'DESC' : 'ASC';

    const users = await User.findAll({
      where,
      order: [[sortBy, order]],
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      attributes: ['id', 'name', 'email', 'address', 'role', 'created_at'],
    });

    res.json(users);
  } catch (err) {
    next(err);
  }
};

exports.getUserDetails = async (req, res, next) => {
  try {
    const user = await User.findByPk(req.params.id, {
      attributes: ['id', 'name', 'email', 'address', 'role', 'created_at'],
    });

    if (!user) {
      return res.status(404).json({ message: 'User not found.' });
    }

    const result = user.toJSON();

<<<<<<< HEAD
    // If the user is an owner, include their store's average rating
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    if (user.role === 'owner') {
      const store = await Store.findOne({
        where: { owner_id: user.id },
        attributes: ['id', 'name', 'email', 'address'],
      });

      if (store) {
        const avg = await Rating.findOne({
          where: { store_id: store.id },
          attributes: [[fn('AVG', col('rating')), 'averageRating']],
          raw: true,
        });
<<<<<<< HEAD
        result.store = {
          ...store.toJSON(),
          averageRating: avg.averageRating ? parseFloat(parseFloat(avg.averageRating).toFixed(1)) : null,
        };
=======
        result.store = { ...store.toJSON(), averageRating: roundAverage(avg.averageRating) };
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      }
    }

    res.json(result);
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
// ── Stores ────────────────────────────────────────────────────
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.addStore = async (req, res, next) => {
  try {
    const { name, email, address, ownerId } = req.body;

<<<<<<< HEAD
    // Verify owner exists and is an owner
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const owner = await User.findByPk(ownerId);
    if (!owner || owner.role !== 'owner') {
      return res.status(400).json({ message: 'Invalid owner. User must have owner role.' });
    }

<<<<<<< HEAD
    // Check owner doesn't already have a store
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const existingStore = await Store.findOne({ where: { owner_id: ownerId } });
    if (existingStore) {
      return res.status(409).json({ message: 'This owner already has a store.' });
    }

    const existingEmail = await Store.findOne({ where: { email } });
    if (existingEmail) {
      return res.status(409).json({ message: 'A store with that email already exists.' });
    }

    const store = await Store.create({ name, email, address, owner_id: ownerId });

    res.status(201).json({ message: 'Store created.', store });
  } catch (err) {
    next(err);
  }
};

exports.listStores = async (req, res, next) => {
  try {
    const where = buildWhere(req.query, ['name', 'email', 'address']);
<<<<<<< HEAD
    const sortBy = req.query.sortBy || 'name';
    const orderDir = req.query.order === 'desc' ? 'DESC' : 'ASC';

    // We need to include avg rating, so use raw query approach
    const stores = await Store.findAll({
      where,
      attributes: {
        include: [
          [fn('AVG', col('ratings.rating')), 'averageRating'],
        ],
      },
      include: [
        {
          model: Rating,
          as: 'ratings',
          attributes: [],
        },
      ],
=======
    const sortColumns = ['name', 'email', 'address', 'rating'];
    const sortBy = sortColumns.includes(req.query.sortBy) ? req.query.sortBy : 'name';
    const orderDir = req.query.order === 'desc' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({
      where,
      attributes: { include: [[fn('AVG', col('ratings.rating')), 'averageRating']] },
      include: [{ model: Rating, as: 'ratings', attributes: [] }],
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      group: ['Store.id'],
      order: sortBy === 'rating'
        ? [[literal('averageRating'), orderDir]]
        : [[sortBy, orderDir]],
      subQuery: false,
    });

    const result = stores.map((s) => {
<<<<<<< HEAD
      const plain = s.toJSON();
      plain.averageRating = plain.averageRating
        ? parseFloat(parseFloat(plain.averageRating).toFixed(1))
        : null;
      return plain;
=======
      const store = s.toJSON();
      store.averageRating = roundAverage(store.averageRating);
      return store;
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
};
