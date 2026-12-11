const mongoose = require('mongoose');

let isMongoConnected = false;

/**
 * Connects to MongoDB if MONGODB_URI is configured.
 * Falls back gracefully to local JSON storage if not configured or unavailable.
 */
async function connectDB() {
  const uri = process.env.MONGODB_URI && process.env.MONGODB_URI.trim();
  if (!uri) {
    console.log('[DB] MONGODB_URI not set. Using local JSON fallback store in ./data');
    isMongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 5000,
    });
    isMongoConnected = true;
    console.log('[DB] Connected to MongoDB successfully');
    return true;
  } catch (err) {
    isMongoConnected = false;
    console.warn('[DB] MongoDB connection failed, falling back to local JSON store:', err.message);
    return false;
  }
}

function getDBStatus() {
  return isMongoConnected && mongoose.connection.readyState === 1;
}

module.exports = {
  connectDB,
  getDBStatus,
};
