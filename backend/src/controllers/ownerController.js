const { fn, col } = require('sequelize');
const { Store, Rating, User } = require('../models');
<<<<<<< HEAD

/**
 * GET /api/owner/store
 * Returns the owner's store average rating and list of raters.
 */
exports.getOwnerDashboard = async (req, res, next) => {
  try {
    const ownerId = req.user.id;

    const store = await Store.findOne({ where: { owner_id: ownerId } });
=======
const { roundAverage } = require('../utils/rating');

exports.getOwnerDashboard = async (req, res, next) => {
  try {
    const store = await Store.findOne({ where: { owner_id: req.user.id } });
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    if (!store) {
      return res.status(404).json({ message: 'No store found for this owner.' });
    }

<<<<<<< HEAD
    // Average rating
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const avg = await Rating.findOne({
      where: { store_id: store.id },
      attributes: [[fn('AVG', col('rating')), 'averageRating']],
      raw: true,
    });

<<<<<<< HEAD
    // List of raters
    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [
        {
          model: User,
          as: 'user',
          attributes: ['name', 'email'],
        },
      ],
=======
    const ratings = await Rating.findAll({
      where: { store_id: store.id },
      include: [{ model: User, as: 'user', attributes: ['name', 'email'] }],
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      attributes: ['rating', 'created_at', 'updated_at'],
      order: [['created_at', 'DESC']],
    });

    const raters = ratings.map((r) => ({
      name: r.user.name,
      email: r.user.email,
      rating: r.rating,
      createdAt: r.created_at,
      updatedAt: r.updated_at,
    }));

    res.json({
<<<<<<< HEAD
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
      },
      averageRating: avg.averageRating
        ? parseFloat(parseFloat(avg.averageRating).toFixed(1))
        : null,
=======
      store: { id: store.id, name: store.name, email: store.email, address: store.address },
      averageRating: roundAverage(avg.averageRating),
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      raters,
    });
  } catch (err) {
    next(err);
  }
};
