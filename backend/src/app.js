const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

<<<<<<< HEAD
// Route imports
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const storeRoutes = require('./routes/stores');
const ownerRoutes = require('./routes/owner');

const app = express();

<<<<<<< HEAD
// ── Global middleware ─────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Routes ────────────────────────────────────────────────────
=======
app.use(cors());
app.use(express.json());

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/owner', ownerRoutes);

<<<<<<< HEAD
// Health check
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

// 404 fallback
=======
app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

<<<<<<< HEAD
// ── Error handler ─────────────────────────────────────────────
=======
>>>>>>> 3a59eb989138f91c0eefbdc7fa72534d04b5d7cb
app.use(errorHandler);

module.exports = app;
