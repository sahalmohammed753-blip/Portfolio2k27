const mongoose = require('mongoose');

const visitorStatSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      required: true,
      unique: true,
      default: 'global',
    },
    totalVisits: {
      type: Number,
      default: 0,
    },
    resumeDownloads: {
      type: Number,
      default: 0,
    },
    visitorHashes: {
      type: [String],
      default: [],
    },
    pageViews: {
      type: Map,
      of: Number,
      default: {},
    },
    dailyVisits: {
      type: Map,
      of: Number,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('VisitorStat', visitorStatSchema);
