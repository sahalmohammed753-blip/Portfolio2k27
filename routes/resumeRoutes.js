const fs = require('fs');
const path = require('path');
const express = require('express');
const VisitorStat = require('../models/VisitorStat');
const { getDBStatus } = require('../config/db');
const { incrementLocalResumeDownload } = require('../utils/fallbackStore');

const router = express.Router();

const RESUME_PATH = path.join(__dirname, '..', 'public', 'assets', 'resume', 'Mohammed_Sahal_K_Resume.pdf');

router.get('/download', async (req, res) => {
  if (!fs.existsSync(RESUME_PATH)) {
    return res.status(404).json({
      success: false,
      message: 'Resume file not found.',
    });
  }

  try {
    if (getDBStatus()) {
      await VisitorStat.findOneAndUpdate(
        { key: 'global' },
        { $inc: { resumeDownloads: 1 } },
        { upsert: true }
      );
    } else {
      await incrementLocalResumeDownload();
    }
  } catch (err) {
    console.warn('[Resume] Could not increment download counter:', err.message);
  }

  return res.download(RESUME_PATH, 'Mohammed_Sahal_K_Resume.pdf');
});

module.exports = router;
