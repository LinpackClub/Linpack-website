const path = require('path');
const express = require('express');
const cors = require('cors');
const config = require('./config/env');
const apiRoutes = require('./routes');
const { notFoundHandler, errorHandler } = require('./middleware/error.middleware');

const app = express();

// Core middleware
app.use(
  cors({
    origin: config.corsOrigin,
    exposedHeaders: ['X-RateLimit-Remaining'],
  })
);
app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true }));

// API routes
// NOTE: Authentication is intentionally omitted for local development/testing.
// Integrate the club website's chosen auth layer (e.g. NextAuth / JWT) before production deployment.
app.use('/api', apiRoutes);

// Serve the temporary HTML testing frontend from BACKEND/public/
app.use(express.static(config.publicDir));

// Fallback to index.html for root browser navigation (non-API paths)
app.get('/', (req, res) => {
  res.sendFile(path.join(config.publicDir, 'index.html'));
});

// 404 and centralized error handling
app.use(notFoundHandler);
app.use(errorHandler);

module.exports = app;
