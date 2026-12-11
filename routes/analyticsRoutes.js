const crypto = require('crypto');
const express = require('express');
const VisitorStat = require('../models/VisitorStat');
const { getDBStatus } = require('../config/db');
const {
  recordLocalVisit,
  getLocalAnalyticsSummary,
} = require('../utils/fallbackStore');

const router = express.Router();

function getTodayKey() {
  return new Date().toISOString().slice(0, 10);
}

function normalizePath(rawPath) {
  if (typeof rawPath !== 'string' || !rawPath.trim()) {
    return '/';
  }
  const clean = rawPath.split('?')[0].trim().slice(0, 120);
  return clean.startsWith('/') ? clean : `/${clean}`;
}

function buildVisitorHash(req, clientToken) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const ua = req.get('user-agent') || 'unknown';
  const seed = clientToken ? `${clientToken}::${ua}` : `${ip}::${ua}`;
  return crypto.createHash('sha256').update(seed).digest('hex').slice(0, 20);
}

function formatMongoSummary(doc, todayKey) {
  const pageViewsObj = doc.pageViews instanceof Map
    ? Object.fromEntries(doc.pageViews)
    : (doc.pageViews || {});
  const dailyObj = doc.dailyVisits instanceof Map
    ? Object.fromEntries(doc.dailyVisits)
    : (doc.dailyVisits || {});

  return {
    totalVisits: doc.totalVisits || 0,
    uniqueVisitors: Array.isArray(doc.visitorHashes) ? doc.visitorHashes.length : 0,
    todayVisits: dailyObj[todayKey] || 0,
    resumeDownloads: doc.resumeDownloads || 0,
    pageViews: pageViewsObj,
  };
}

router.post('/visit', async (req, res) => {
  try {
    const todayKey = getTodayKey();
    const pathName = normalizePath(req.body?.path);
    const clientToken = typeof req.body?.visitorToken === 'string' ? req.body.visitorToken.slice(0, 64) : '';
    const visitorHash = buildVisitorHash(req, clientToken);

    if (getDBStatus()) {
      const safeKey = pathName.replace(/\./g, '_');
      const doc = await VisitorStat.findOneAndUpdate(
        { key: 'global' },
        {
          $inc: {
            totalVisits: 1,
            [`pageViews.${safeKey}`]: 1,
            [`dailyVisits.${todayKey}`]: 1,
          },
          $addToSet: {
            visitorHashes: visitorHash,
          },
        },
        { upsert: true, new: true }
      );

      return res.json({
        success: true,
        storage: 'mongodb',
        summary: formatMongoSummary(doc, todayKey),
      });
    }

    const summary = await recordLocalVisit({ pathName, visitorHash, todayKey });
    return res.json({
      success: true,
      storage: 'local',
      summary,
    });
  } catch (err) {
    console.error('[Analytics] Failed to record visit:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to record analytics visit.',
    });
  }
});

router.get('/summary', async (req, res) => {
  try {
    const todayKey = getTodayKey();

    if (getDBStatus()) {
      const doc = await VisitorStat.findOne({ key: 'global' }).lean();
      const summary = doc
        ? formatMongoSummary(doc, todayKey)
        : { totalVisits: 0, uniqueVisitors: 0, todayVisits: 0, resumeDownloads: 0, pageViews: {} };

      return res.json({
        success: true,
        storage: 'mongodb',
        summary,
      });
    }

    const summary = await getLocalAnalyticsSummary(todayKey);
    return res.json({
      success: true,
      storage: 'local',
      summary,
    });
  } catch (err) {
    console.error('[Analytics] Failed to load summary:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Failed to load analytics summary.',
    });
  }
});

module.exports = router;
