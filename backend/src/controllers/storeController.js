const { Op, fn, col, literal } = require('sequelize');
const { Store, Rating } = require('../models');
<<<<<<< HEAD

/**
 * GET /api/stores
 * Normal user: list stores with overallRating and myRating.
 * Supports ?name=&address=&sortBy=&order=
 */
exports.listStores = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const where = {};

=======
const { roundAverage } = require('../utils/rating');

exports.listStores = async (req, res, next) => {
  try {
    const where = {};
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    if (req.query.name) {
      where.name = { [Op.like]: `%${req.query.name}%` };
    }
    if (req.query.address) {
      where.address = { [Op.like]: `%${req.query.address}%` };
    }

<<<<<<< HEAD
    const sortBy = req.query.sortBy || 'name';
=======
    const sortColumns = ['name', 'email', 'address', 'rating'];
    const sortBy = sortColumns.includes(req.query.sortBy) ? req.query.sortBy : 'name';
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const orderDir = req.query.order === 'desc' ? 'DESC' : 'ASC';

    const stores = await Store.findAll({
      where,
<<<<<<< HEAD
      attributes: {
        include: [
          [fn('AVG', col('ratings.rating')), 'overallRating'],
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
      attributes: { include: [[fn('AVG', col('ratings.rating')), 'overallRating']] },
      include: [{ model: Rating, as: 'ratings', attributes: [] }],
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      group: ['Store.id'],
      order: sortBy === 'rating'
        ? [[literal('overallRating'), orderDir]]
        : [[sortBy, orderDir]],
      subQuery: false,
    });

<<<<<<< HEAD
    // Fetch user's own ratings for all stores in one query
    const storeIds = stores.map((s) => s.id);
    const myRatings = await Rating.findAll({
      where: { user_id: userId, store_id: { [Op.in]: storeIds } },
=======
    const myRatings = await Rating.findAll({
      where: { user_id: req.user.id, store_id: { [Op.in]: stores.map((s) => s.id) } },
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      attributes: ['store_id', 'rating'],
      raw: true,
    });
    const myRatingMap = {};
    myRatings.forEach((r) => {
      myRatingMap[r.store_id] = r.rating;
    });

    const result = stores.map((s) => {
<<<<<<< HEAD
      const plain = s.toJSON();
      plain.overallRating = plain.overallRating
        ? parseFloat(parseFloat(plain.overallRating).toFixed(1))
        : null;
      plain.myRating = myRatingMap[plain.id] || null;
      return plain;
=======
      const store = s.toJSON();
      store.overallRating = roundAverage(store.overallRating);
      store.myRating = myRatingMap[store.id] || null;
      return store;
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    });

    res.json(result);
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
/**
 * POST /api/stores/:id/rating
 * Submit a new rating (1 to 5).
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.submitRating = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const storeId = parseInt(req.params.id, 10);

    const store = await Store.findByPk(storeId);
    if (!store) {
      return res.status(404).json({ message: 'Store not found.' });
    }

    const existing = await Rating.findOne({ where: { user_id: userId, store_id: storeId } });
    if (existing) {
      return res.status(409).json({ message: 'You have already rated this store. Use PUT to modify.' });
    }

    const rating = await Rating.create({
      user_id: userId,
      store_id: storeId,
      rating: req.body.rating,
    });

    res.status(201).json({ message: 'Rating submitted.', rating });
  } catch (err) {
    next(err);
  }
};

<<<<<<< HEAD
/**
 * PUT /api/stores/:id/rating
 * Modify own existing rating.
 */
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
exports.updateRating = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const storeId = parseInt(req.params.id, 10);

    const existing = await Rating.findOne({ where: { user_id: userId, store_id: storeId } });
    if (!existing) {
      return res.status(404).json({ message: 'You have not rated this store yet.' });
    }

    existing.rating = req.body.rating;
    await existing.save();

    res.json({ message: 'Rating updated.', rating: existing });
  } catch (err) {
    next(err);
  }
};
