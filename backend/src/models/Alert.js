const mongoose = require('mongoose');
const { ALERT_SEVERITIES } = require('../utils/constants');

const alertSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    service: { type: String },
    severity: {
      type: String,
      enum: ALERT_SEVERITIES,
      default: 'MEDIUM',
      index: true,
    },
    message: { type: String, required: true },
    status: {
      type: String,
      enum: ['active', 'acknowledged', 'resolved'],
      default: 'active',
      index: true,
    },
    dedupeKey: { type: String },
    occurrences: { type: Number, default: 1 },
    lastTriggeredAt: { type: Date, default: Date.now },
    tags: [{ type: String }],
    metadata: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

alertSchema.index({ dedupeKey: 1 }, { unique: false });

module.exports = mongoose.model('Alert', alertSchema);


