require('dotenv').config();
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connected.');

<<<<<<< HEAD
    // Sync models (use { alter: true } in dev to auto-update schema)
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    await sequelize.sync({ alter: true });
    console.log('✓ Models synchronized.');

    app.listen(PORT, () => {
      console.log(`✓ Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('✗ Failed to start:', err);
    process.exit(1);
  }
}

start();
