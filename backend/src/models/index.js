const sequelize = require('../config/database');
const User = require('./User');
const Store = require('./Store');
const Rating = require('./Rating');

<<<<<<< HEAD
// Associations
// User -> Store (owner)
User.hasOne(Store, { foreignKey: 'owner_id', as: 'store' });
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

// User -> Rating
User.hasMany(Rating, { foreignKey: 'user_id', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

// Store -> Rating
=======
User.hasOne(Store, { foreignKey: 'owner_id', as: 'store' });
Store.belongsTo(User, { foreignKey: 'owner_id', as: 'owner' });

User.hasMany(Rating, { foreignKey: 'user_id', as: 'ratings' });
Rating.belongsTo(User, { foreignKey: 'user_id', as: 'user' });

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
Store.hasMany(Rating, { foreignKey: 'store_id', as: 'ratings' });
Rating.belongsTo(Store, { foreignKey: 'store_id', as: 'store' });

module.exports = { sequelize, User, Store, Rating };
