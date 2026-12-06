require('dotenv').config();
const mysql = require('mysql2/promise');
const app = require('./src/app');
const { sequelize } = require('./src/models');

const PORT = process.env.PORT || 5000;

async function start() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error('JWT_SECRET is required');
    }

    const requiredDatabaseSettings = ['DB_HOST', 'DB_USER', 'DB_PASS', 'DB_NAME'];
    const missing = requiredDatabaseSettings.filter((key) => !process.env[key]);
    if (missing.length > 0) {
      throw new Error(`Missing required environment variables: ${missing.join(', ')}`);
    }

    const bootstrap = await mysql.createConnection({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT || 3306,
      user: process.env.DB_USER,
      password: process.env.DB_PASS,
    });
    await bootstrap.query(
      `CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME.replace(/`/g, '``')}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await bootstrap.end();

    await sequelize.authenticate();
    console.log('✓ Database connected.');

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
