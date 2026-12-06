require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User } = require('../src/models');
const { addUserSchema } = require('../src/validators/schemas');

async function createAdmin() {
  try {
    const admin = {
      name: process.env.ADMIN_NAME,
      email: process.env.ADMIN_EMAIL,
      password: process.env.ADMIN_PASSWORD,
      role: 'admin',
    };
    const { error, value } = addUserSchema.validate(admin, {
      abortEarly: false,
      convert: true,
      stripUnknown: true,
    });

    if (error) {
      throw new Error(`Invalid admin configuration: ${error.details.map((item) => item.message).join('; ')}`);
    }

    await sequelize.authenticate();
    const passwordHash = await bcrypt.hash(value.password, 12);
    await User.create({
      name: value.name,
      email: value.email,
      password: passwordHash,
      role: 'admin',
    });
    console.log(`Created admin account: ${value.email}`);
  } catch (err) {
    console.error('Failed to create admin:', err.message);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

createAdmin();
