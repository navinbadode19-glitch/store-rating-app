const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Store = sequelize.define('Store', {
<<<<<<< HEAD
  id: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
    unique: true,
  },
  address: {
    type: DataTypes.STRING(400),
    allowNull: true,
  },
  owner_id: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
=======
  id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
  name: { type: DataTypes.STRING(255), allowNull: false },
  email: { type: DataTypes.STRING(255), allowNull: false, unique: true },
  address: { type: DataTypes.STRING(400), allowNull: true },
  owner_id: { type: DataTypes.INTEGER, allowNull: false },
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
}, {
  tableName: 'stores',
  timestamps: false,
});

module.exports = Store;
