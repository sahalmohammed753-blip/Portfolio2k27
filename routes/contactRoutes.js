const crypto = require('crypto');
const express = require('express');
const ContactMessage = require('../models/ContactMessage');
const { getDBStatus } = require('../config/db');
const { saveContactMessage } = require('../utils/fallbackStore');

const router = express.Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitMap = new Map();

function getVisitorHash(req) {
  const ip = req.ip || req.socket?.remoteAddress || 'unknown';
  const ua = req.get('user-agent') || 'unknown';
  return crypto.createHash('sha256').update(`${ip}::${ua}`).digest('hex').slice(0, 16);
}

function isRateLimited(key) {
  const now = Date.now();
  const timestamps = (rateLimitMap.get(key) || []).filter((ts) => now - ts < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    rateLimitMap.set(key, timestamps);
    return true;
  }
  timestamps.push(now);
  rateLimitMap.set(key, timestamps);
  return false;
}

function validatePayload({ name, email, subject, message }) {
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    return 'Please enter your name (at least 2 characters).';
  }
  if (!email || typeof email !== 'string' || !EMAIL_REGEX.test(email.trim())) {
    return 'Please provide a valid email address.';
  }
  if (!subject || typeof subject !== 'string' || subject.trim().length < 3) {
    return 'Please enter a subject (at least 3 characters).';
  }
  if (!message || typeof message !== 'string' || message.trim().length < 10) {
    return 'Please write a message (at least 10 characters).';
  }
  if (message.trim().length > 3000) {
    return 'Message cannot exceed 3000 characters.';
  }
  return null;
}

router.post('/', async (req, res) => {
  try {
    const visitorHash = getVisitorHash(req);
    if (isRateLimited(visitorHash)) {
      return res.status(429).json({
        success: false,
        message: 'Too many messages sent recently. Please wait a minute and try again.',
      });
    }

    const { name, email, subject, message } = req.body || {};
    const validationError = validatePayload({ name, email, subject, message });
    if (validationError) {
      return res.status(400).json({
        success: false,
        message: validationError,
      });
    }

    const sanitized = {
      name: name.trim().slice(0, 100),
      email: email.trim().toLowerCase().slice(0, 160),
      subject: subject.trim().slice(0, 180),
      message: message.trim().slice(0, 3000),
      visitorHash,
    };

    if (getDBStatus()) {
      const saved = await ContactMessage.create(sanitized);
      return res.status(201).json({
        success: true,
        id: saved._id,
        storage: 'mongodb',
        message: 'Thank you! Your message has been received and saved.',
      });
    }

    const saved = await saveContactMessage(sanitized);
    return res.status(201).json({
      success: true,
      id: saved.id,
      storage: 'local',
      message: 'Thank you! Your message has been received and saved.',
    });
  } catch (err) {
    console.error('[Contact] Error saving message:', err.message);
    return res.status(500).json({
      success: false,
      message: 'Unable to send your message right now. Please try again later.',
    });
  }
});

module.exports = router;
