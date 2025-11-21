const mongoose = require('mongoose');
const { SEVERITIES } = require('../utils/constants');

const logSchema = new mongoose.Schema(
  {
    timestamp: { type: Date, default: Date.now, index: true },
    service: { type: String, required: true, index: true },
    severity: { type: String, enum: SEVERITIES, default: 'INFO', index: true },
    message: { type: String, required: true },
    metadata: { type: mongoose.Schema.Types.Mixed },
    tags: [{ type: String, index: true }],
    hashKey: { type: String, index: true },
  },
  { timestamps: true }
);

logSchema.index({ message: 'text' });
logSchema.index({ timestamp: -1 });

module.exports = mongoose.model('Log', logSchema);


