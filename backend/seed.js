<<<<<<< HEAD
/**
 * Seed script: populates comprehensive test data (admins, store owners, users, stores, and ratings).
 *
 * Usage:  node seed.js
 */
=======
// Wipes and recreates all tables, then loads sample data. Run with: node seed.js
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { sequelize, User, Store, Rating } = require('./src/models');

async function seed() {
  try {
    await sequelize.authenticate();
    console.log('✓ Database connected.');

<<<<<<< HEAD
    // Sync (force: true drops & recreates tables for clean seed)
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    await sequelize.sync({ force: true });
    console.log('✓ Tables recreated.');

    const adminHash = await bcrypt.hash('Admin@1234', 10);
    const ownerHash = await bcrypt.hash('Owner@1234', 10);
    const userHash = await bcrypt.hash('User@12345', 10);

<<<<<<< HEAD
    // ── 1. Admins ────────────────────────────────────────────────
    const admin = await User.create({
=======
    await User.create({
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      name: 'System Administrator',
      email: 'admin@storerating.com',
      password: adminHash,
      address: '100 Tech HQ Plaza, Silicon Valley, CA',
      role: 'admin',
    });

<<<<<<< HEAD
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
=======
    const ownerList = [
      { name: 'Robert Bartholomew Vance', email: 'owner@storerating.com', address: '456 Commerce Ave, Market Town' },
      { name: 'Sarah Jennifer Connor', email: 'owner2@storerating.com', address: '789 Retail Row, Metro Center' },
      { name: 'Michael Gary Scott Senior', email: 'owner3@storerating.com', address: '1725 Slough Avenue, Scranton, PA' },
      { name: 'Laura Katherine Whitfield', email: 'owner4@storerating.com', address: '18 Harbor Lane, Portland, OR' },
      { name: 'Daniel Marcus Greenfield', email: 'owner5@storerating.com', address: '260 Orchard Road, Sacramento, CA' },
      { name: 'Naomi Elizabeth Fairchild', email: 'owner6@storerating.com', address: '71 College Street, Madison, WI' },
    ];

    const owners = [];
    for (const o of ownerList) {
      owners.push(await User.create({ ...o, password: ownerHash, role: 'owner' }));
    }

    const userList = [
      { name: 'Alice Elizabeth Smith', email: 'user1@storerating.com', address: '12 Maple Street, Boston' },
      { name: 'Bob Alexander Johnson Jr.', email: 'user2@storerating.com', address: '44 Oak Avenue, Chicago' },
      { name: 'Charlie Benjamin Brown Jr.', email: 'user3@storerating.com', address: '99 Pine Road, Seattle' },
      { name: 'Diana Themyscira Prince', email: 'user4@storerating.com', address: '202 Gotham Blvd, Metropolis' },
      { name: 'Ethan Michael Hunt Junior', email: 'user5@storerating.com', address: '500 Mission St, San Francisco' },
      { name: 'Fiona Monica Gallagher', email: 'user6@storerating.com', address: '300 Southside Ave, Chicago' },
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    ];

    const users = [];
    for (const u of userList) {
<<<<<<< HEAD
      const created = await User.create({
        ...u,
        password: userHash,
        role: 'user',
      });
      users.push(created);
    }
    console.log(`✓ Created 1 Admin, 3 Owners, and ${users.length} Users.`);

    // ── 4. Stores ────────────────────────────────────────────────
=======
      users.push(await User.create({ ...u, password: userHash, role: 'user' }));
    }
    console.log(`✓ Created 1 Admin, ${owners.length} Owners, and ${users.length} Users.`);

    // one store per owner
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    const storesData = [
      {
        name: 'TechHub Electronics & Gadgets',
        email: 'contact@techhub.com',
        address: '101 Innovation Parkway, Suite 400',
<<<<<<< HEAD
        owner_id: owner1.id,
=======
        owner_id: owners[0].id,
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      },
      {
        name: 'Artisan Gourmet Coffee',
        email: 'hello@artisancoffee.com',
        address: '42 Brew Station Alley, Downtown',
<<<<<<< HEAD
        owner_id: owner1.id,
      },
      {
        name: 'Urban Chic Apparel',
        email: 'support@urbanchic.com',
        address: '88 Fashion District Plaza',
        owner_id: owner2.id,
=======
        owner_id: owners[3].id,
      },
      {
        name: 'Urban Chic Apparel Boutique',
        email: 'support@urbanchic.com',
        address: '88 Fashion District Plaza',
        owner_id: owners[1].id,
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      },
      {
        name: 'Fresh Harvest Organics',
        email: 'info@freshharvest.com',
        address: '50 Green Eco Blvd, Suburbia',
<<<<<<< HEAD
        owner_id: owner2.id,
=======
        owner_id: owners[4].id,
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      },
      {
        name: 'Dunder Mifflin Paper Co.',
        email: 'sales@dundermifflin.com',
        address: '1725 Slough Avenue, Scranton',
<<<<<<< HEAD
        owner_id: owner3.id,
=======
        owner_id: owners[2].id,
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      },
      {
        name: 'Cosmic Books & Comics',
        email: 'books@cosmicreading.com',
        address: '304 Reader Way, University District',
<<<<<<< HEAD
        owner_id: owner3.id,
=======
        owner_id: owners[5].id,
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
      },
    ];

    const stores = [];
    for (const s of storesData) {
<<<<<<< HEAD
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
=======
      stores.push(await Store.create(s));
    }
    console.log(`✓ Created ${stores.length} Stores.`);

    // [user index, store index, rating]
    const ratingData = [
      [0, 0, 5], [1, 0, 4], [2, 0, 5], [3, 0, 4],
      [0, 1, 5], [1, 1, 5], [4, 1, 4],
      [2, 2, 3], [3, 2, 4], [5, 2, 4],
      [1, 3, 5], [4, 3, 4],
      [0, 4, 5], [5, 4, 5], [2, 4, 4],
      [3, 5, 5], [4, 5, 4],
    ];

    for (const [u, s, rating] of ratingData) {
      await Rating.create({ user_id: users[u].id, store_id: stores[s].id, rating });
    }
    console.log(`✓ Added ${ratingData.length} sample ratings across stores.`);
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb

    console.log('\n── Seeding Complete ──');
    console.log('📌 Test Credentials:');
    console.log('  • Admin:       admin@storerating.com   / Admin@1234');
<<<<<<< HEAD
    console.log('  • Owner 1:     owner@storerating.com   / Owner@1234');
    console.log('  • Owner 2:     owner2@storerating.com  / Owner@1234');
    console.log('  • Owner 3:     owner3@storerating.com  / Owner@1234');
=======
    console.log('  • Owners:      owner@storerating.com, owner2@ ... owner6@storerating.com / Owner@1234');
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
    console.log('  • Users:       user1@storerating.com to user6@storerating.com / User@12345');

    process.exit(0);
  } catch (err) {
    console.error('✗ Seed failed:', err);
    process.exit(1);
  }
}

seed();
