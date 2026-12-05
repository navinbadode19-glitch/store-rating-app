/**
 * Seed script: populates comprehensive test data (admins, store owners, users, stores, and ratings).
 *
 * Usage:  node seed.js
 */
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Store, Rating } = require('./src/models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connected.');

    // Sync (force: true drops & recreates tables for clean seed)
    await sequelize.sync({ force: true });
    console.log('✓ Tables recreated.');

    const adminHash = await bcrypt.hash('Admin@1234', 10);
    const ownerHash = await bcrypt.hash('Owner@1234', 10);
    const userHash = await bcrypt.hash('User@12345', 10);

    // ── 1. Admins ────────────────────────────────────────────────
    const admin = await User.create({
      name: 'System Administrator',
      email: 'admin@storerating.com',
      password: adminHash,
      address: '100 Tech HQ Plaza, Silicon Valley, CA',
      role: 'admin',
    });

    // ── 2. Store Owners ──────────────────────────────────────────
    const owner1 = await User.create({
      name: 'Robert Vance',
      email: 'owner@storerating.com',
      password: ownerHash,
      address: '456 Commerce Ave, Market Town',
      role: 'owner',
    });

    const owner2 = await User.create({
      name: 'Sarah Connor',
      email: 'owner2@storerating.com',
      password: ownerHash,
      address: '789 Retail Row, Metro Center',
      role: 'owner',
    });

    const owner3 = await User.create({
      name: 'Michael Scott',
      email: 'owner3@storerating.com',
      password: ownerHash,
      address: '1725 Slough Avenue, Scranton, PA',
      role: 'owner',
    });

    // ── 3. Normal Users ──────────────────────────────────────────
    const userList = [
      { name: 'Alice Smith', email: 'user1@storerating.com', address: '12 Maple Street, Boston' },
      { name: 'Bob Johnson', email: 'user2@storerating.com', address: '44 Oak Avenue, Chicago' },
      { name: 'Charlie Brown', email: 'user3@storerating.com', address: '99 Pine Road, Seattle' },
      { name: 'Diana Prince', email: 'user4@storerating.com', address: '202 Gotham Blvd, Metropolis' },
      { name: 'Ethan Hunt', email: 'user5@storerating.com', address: '500 Mission St, San Francisco' },
      { name: 'Fiona Gallagher', email: 'user6@storerating.com', address: '300 Southside Ave, Chicago' },
    ];

    const users = [];
    for (const u of userList) {
      const created = await User.create({
        ...u,
        password: userHash,
        role: 'user',
      });
      users.push(created);
    }
    console.log(`✓ Created 1 Admin, 3 Owners, and ${users.length} Users.`);

    // ── 4. Stores ────────────────────────────────────────────────
    const storesData = [
      {
        name: 'TechHub Electronics & Gadgets',
        email: 'contact@techhub.com',
        address: '101 Innovation Parkway, Suite 400',
        owner_id: owner1.id,
      },
      {
        name: 'Artisan Gourmet Coffee',
        email: 'hello@artisancoffee.com',
        address: '42 Brew Station Alley, Downtown',
        owner_id: owner1.id,
      },
      {
        name: 'Urban Chic Apparel',
        email: 'support@urbanchic.com',
        address: '88 Fashion District Plaza',
        owner_id: owner2.id,
      },
      {
        name: 'Fresh Harvest Organics',
        email: 'info@freshharvest.com',
        address: '50 Green Eco Blvd, Suburbia',
        owner_id: owner2.id,
      },
      {
        name: 'Dunder Mifflin Paper Co.',
        email: 'sales@dundermifflin.com',
        address: '1725 Slough Avenue, Scranton',
        owner_id: owner3.id,
      },
      {
        name: 'Cosmic Books & Comics',
        email: 'books@cosmicreading.com',
        address: '304 Reader Way, University District',
        owner_id: owner3.id,
      },
    ];

    const stores = [];
    for (const s of storesData) {
      const created = await Store.create(s);
      stores.push(created);
    }
    console.log(`✓ Created ${stores.length} Stores.`);

    // ── 5. Ratings ───────────────────────────────────────────────
    // Matrix of ratings to populate realistic average ratings
    const sampleRatings = [
      // TechHub Electronics (store 0)
      { user_id: users[0].id, store_id: stores[0].id, rating: 5 },
      { user_id: users[1].id, store_id: stores[0].id, rating: 4 },
      { user_id: users[2].id, store_id: stores[0].id, rating: 5 },
      { user_id: users[3].id, store_id: stores[0].id, rating: 4 },

      // Artisan Gourmet Coffee (store 1)
      { user_id: users[0].id, store_id: stores[1].id, rating: 5 },
      { user_id: users[1].id, store_id: stores[1].id, rating: 5 },
      { user_id: users[4].id, store_id: stores[1].id, rating: 4 },

      // Urban Chic Apparel (store 2)
      { user_id: users[2].id, store_id: stores[2].id, rating: 3 },
      { user_id: users[3].id, store_id: stores[2].id, rating: 4 },
      { user_id: users[5].id, store_id: stores[2].id, rating: 4 },

      // Fresh Harvest Organics (store 3)
      { user_id: users[1].id, store_id: stores[3].id, rating: 5 },
      { user_id: users[4].id, store_id: stores[3].id, rating: 4 },

      // Dunder Mifflin (store 4)
      { user_id: users[0].id, store_id: stores[4].id, rating: 5 },
      { user_id: users[5].id, store_id: stores[4].id, rating: 5 },
      { user_id: users[2].id, store_id: stores[4].id, rating: 4 },

      // Cosmic Books (store 5)
      { user_id: users[3].id, store_id: stores[5].id, rating: 5 },
      { user_id: users[4].id, store_id: stores[5].id, rating: 4 },
    ];

    for (const r of sampleRatings) {
      await Rating.create(r);
    }
    console.log(`✓ Added ${sampleRatings.length} sample ratings across stores.`);

    console.log('\n── Seeding Complete ──');
    console.log('📌 Test Credentials:');
    console.log('  • Admin:       admin@storerating.com   / Admin@1234');
    console.log('  • Owner 1:     owner@storerating.com   / Owner@1234');
    console.log('  • Owner 2:     owner2@storerating.com  / Owner@1234');
    console.log('  • Owner 3:     owner3@storerating.com  / Owner@1234');
    console.log('  • Users:       user1@storerating.com to user6@storerating.com / User@12345');

    process.exit(0);
  } catch (err) {
    console.error('✗ Seed failed:', err);
    process.exit(1);
  }
}

seed();
