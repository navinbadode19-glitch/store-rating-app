const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Rating = sequelize.define('Rating', {
<<<<<<< HEAD
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  user_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  store_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  rating: {
    type: DataTypes.TINYINT,
    allowNull: false,
    validate: {
      min: 1,
      max: 5,
    },
=======
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  user_id: { type: DataTypes.INTEGER, allowNull: false },
  store_id: { type: DataTypes.INTEGER, allowNull: false },
  rating: {
    type: DataTypes.TINYINT,
    allowNull: false,
    validate: { min: 1, max: 5 },
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
  },
}, {
  tableName: 'ratings',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
<<<<<<< HEAD
  indexes: [
    {
      unique: true,
      fields: ['user_id', 'store_id'],
    },
  ],
=======
  indexes: [{ unique: true, fields: ['user_id', 'store_id'] }],
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
});

module.exports = Rating;
