const express = require('express');
const cors = require('cors');
const errorHandler = require('./middleware/errorHandler');

const authRoutes = require('./routes/auth');
const adminRoutes = require('./routes/admin');
const storeRoutes = require('./routes/stores');
const ownerRoutes = require('./routes/owner');

const app = express();

const allowedOrigins = (process.env.CORS_ORIGIN || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) return callback(null, true);

    if (!process.env.CORS_ORIGIN && process.env.NODE_ENV !== 'production') {
      try {
        const url = new URL(origin);
        const port = Number(url.port);
        const isLocalDevOrigin = url.protocol === 'http:'
          && ['localhost', '127.0.0.1'].includes(url.hostname)
          && port >= 5173
          && port <= 5199;
        if (isLocalDevOrigin) return callback(null, true);
      } catch {
        return callback(new Error('Origin is not allowed by CORS'));
      }
    }

    return callback(new Error('Origin is not allowed by CORS'));
  },
}));
app.use(express.json({ limit: '100kb' }));

app.use('/api/auth', authRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/stores', storeRoutes);
app.use('/api/owner', ownerRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.use((req, res) => {
  res.status(404).json({ message: 'Route not found.' });
});

app.use(errorHandler);

module.exports = app;
