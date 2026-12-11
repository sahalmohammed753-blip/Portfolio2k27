const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const MESSAGES_FILE = path.join(DATA_DIR, 'messages.json');
const ANALYTICS_FILE = path.join(DATA_DIR, 'analytics.json');

const DEFAULT_ANALYTICS = {
  totalVisits: 0,
  resumeDownloads: 0,
  visitorHashes: [],
  pageViews: {},
  dailyVisits: {},
  updatedAt: new Date().toISOString(),
};

async function ensureDataDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

async function readJsonFile(filePath, fallbackValue) {
  try {
    const raw = await fs.readFile(filePath, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') {
      return structuredClone(fallbackValue);
    }
    throw err;
  }
}

async function writeJsonFile(filePath, data) {
  await ensureDataDir();
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf8');
}

async function saveContactMessage(entry) {
  const messages = await readJsonFile(MESSAGES_FILE, []);
  const record = {
    id: `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    ...entry,
    createdAt: new Date().toISOString(),
  };
  messages.push(record);
  await writeJsonFile(MESSAGES_FILE, messages);
  return record;
}

async function recordLocalVisit({ pathName, visitorHash, todayKey }) {
  const stats = await readJsonFile(ANALYTICS_FILE, DEFAULT_ANALYTICS);
  stats.totalVisits = (stats.totalVisits || 0) + 1;

  if (visitorHash && !stats.visitorHashes.includes(visitorHash)) {
    stats.visitorHashes.push(visitorHash);
    if (stats.visitorHashes.length > 5000) {
      stats.visitorHashes = stats.visitorHashes.slice(-5000);
    }
  }

  stats.pageViews[pathName] = (stats.pageViews[pathName] || 0) + 1;
  stats.dailyVisits[todayKey] = (stats.dailyVisits[todayKey] || 0) + 1;
  stats.updatedAt = new Date().toISOString();

  await writeJsonFile(ANALYTICS_FILE, stats);
  return formatAnalyticsSummary(stats, todayKey);
}

async function incrementLocalResumeDownload() {
  const stats = await readJsonFile(ANALYTICS_FILE, DEFAULT_ANALYTICS);
  stats.resumeDownloads = (stats.resumeDownloads || 0) + 1;
  stats.updatedAt = new Date().toISOString();
  await writeJsonFile(ANALYTICS_FILE, stats);
}

async function getLocalAnalyticsSummary(todayKey) {
  const stats = await readJsonFile(ANALYTICS_FILE, DEFAULT_ANALYTICS);
  return formatAnalyticsSummary(stats, todayKey);
}

function formatAnalyticsSummary(stats, todayKey) {
  return {
    totalVisits: stats.totalVisits || 0,
    uniqueVisitors: Array.isArray(stats.visitorHashes) ? stats.visitorHashes.length : 0,
    todayVisits: (stats.dailyVisits && stats.dailyVisits[todayKey]) || 0,
    resumeDownloads: stats.resumeDownloads || 0,
    pageViews: stats.pageViews || {},
  };
}

module.exports = {
  saveContactMessage,
  recordLocalVisit,
  incrementLocalResumeDownload,
  getLocalAnalyticsSummary,
};
