const app = require('../src/app');
const { sequelize } = require('../src/models');

let databaseReady;

async function initializeDatabase() {
  if (!databaseReady) {
    databaseReady = sequelize
      .authenticate()
      .then(() => sequelize.sync({ alter: true }))
      .catch((error) => {
        databaseReady = undefined;
        throw error;
      });
  }

  return databaseReady;
}

module.exports = async function handler(req, res) {
  await initializeDatabase();
  return app(req, res);
};
