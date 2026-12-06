require('dotenv').config();
const { sequelize } = require('../src/models');

async function syncSchema() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();
    console.log('Database schema is ready.');
  } catch (err) {
    console.error('Failed to sync database schema:', err);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

syncSchema();
