const mongoose = require('mongoose');

const conditionSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ['contains', 'equals', 'regex'],
      default: 'contains',
    },
    field: { type: String, default: 'message' },
    value: { type: String, required: true },
    severity: { type: String, enum: ['INFO', 'WARN', 'ERROR'], default: 'ERROR' },
  },
  { _id: false }
);

const thresholdSchema = new mongoose.Schema(
  {
    count: { type: Number, default: 5 },
    intervalSeconds: { type: Number, default: 60 },
  },
  { _id: false }
);

const detectionRuleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    service: { type: String, default: 'any' },
    enabled: { type: Boolean, default: true },
    severity: { type: String, enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'], default: 'MEDIUM' },
    conditions: [conditionSchema],
    threshold: thresholdSchema,
    description: { type: String },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DetectionRule', detectionRuleSchema);


