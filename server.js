
require('dotenv').config();

const path = require('path');
const express = require('express');
const helmet = require('helmet');

const { connectDB, getDBStatus } = require('./config/db');

const contactRoutes = require('./routes/contactRoutes');
const analyticsRoutes = require('./routes/analyticsRoutes');
const resumeRoutes = require('./routes/resumeRoutes');

const app = express();

const PORT = Number(process.env.PORT) || 5000;
const PUBLIC_DIR = path.join(__dirname, 'public');

// Reuse one database connection attempt per server instance.
let dbConnectionPromise;

function ensureDBConnected() {
  if (!dbConnectionPromise) {
    dbConnectionPromise = connectDB();
  }

  return dbConnectionPromise;
}

// Security headers
app.use(
  helmet({
    contentSecurityPolicy: {
      directives: {
        defaultSrc: ["'self'"],
        styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
        fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
        imgSrc: ["'self'", 'data:', 'blob:'],
        scriptSrc: ["'self'"],
        connectSrc: ["'self'"],
      },
    },
  })
);

// Request parsing
app.use(express.json({ limit: '64kb' }));
app.use(express.urlencoded({ extended: false }));

// Send visitors to the static homepage served by Vercel.
app.get('/', (req, res) => {
  res.redirect(302, '/index.html');
});

// Connect to MongoDB before processing API requests.
app.use('/api', async (req, res, next) => {
  try {
    await ensureDBConnected();
    next();
  } catch (error) {
    next(error);
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    database: getDBStatus() ? 'mongodb' : 'local-fallback',
    timestamp: new Date().toISOString(),
  });
});

// API routes
app.use('/api/contact', contactRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/resume', resumeRoutes);

// Static files for local development.
// Vercel serves files from public/ through its CDN.
app.use(express.static(PUBLIC_DIR, { extensions: ['html'] }));

// Project pages
app.get('/projects/:slug', (req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'project.html'));
});

// 404 handler
app.use((req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      success: false,
      message: 'API endpoint not found.',
    });
  }

  return res.status(404).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

// Error handler
app.use((err, req, res, next) => {
  console.error('[Server] Unhandled error:', err);

  if (res.headersSent) {
    return next(err);
  }

  if (req.path.startsWith('/api/')) {
    return res.status(500).json({
      success: false,
      message: 'Internal server error.',
    });
  }

  return res.status(500).sendFile(path.join(PUBLIC_DIR, '404.html'));
});

// Local development server
async function startServer() {
  await ensureDBConnected();

  app.listen(PORT, () => {
    console.log(`[Server] Portfolio running at http://localhost:${PORT}`);
  });
}

if (require.main === module) {
  startServer();
}

// Export the Express application for Vercel.
module.exports = app;
