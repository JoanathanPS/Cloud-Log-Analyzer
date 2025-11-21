const DetectionRule = require('../models/DetectionRule');
const { createOrUpdateAlert } = require('./alertService');
const { STREAM_EVENTS } = require('../utils/constants');

const thresholdState = new Map();
const anomalyState = new Map();

const evaluateCondition = (log, condition) => {
  const fieldValue = (log[condition.field] || '').toString();
  const compare = condition.value;

  switch (condition.type) {
    case 'equals':
      return fieldValue === compare;
    case 'regex':
      return new RegExp(compare, 'i').test(fieldValue);
    case 'contains':
    default:
      return fieldValue.toLowerCase().includes(compare.toLowerCase());
  }
};

const checkThreshold = (ruleKey, threshold) => {
  const now = Date.now();
  const windowMs = (threshold.intervalSeconds || 60) * 1000;
  const state = thresholdState.get(ruleKey) || [];
  const nextState = [...state.filter((ts) => now - ts < windowMs), now];
  thresholdState.set(ruleKey, nextState);
  return nextState.length >= (threshold.count || 5);
};

const detectAnomaly = (log) => {
  const key = `${log.service}-${log.severity}`;
  const now = Date.now();
  const state = anomalyState.get(key) || [];
  const nextState = [...state.filter((ts) => now - ts < 60000), now];
  anomalyState.set(key, nextState);
  return nextState.length > 20;
};

const processRules = async (log, io) => {
  const rules = await DetectionRule.find({ enabled: true });
  const alerts = [];

  for (const rule of rules) {
    if (rule.service !== 'any' && rule.service !== log.service) continue;

    const allMatch =
      rule.conditions.length === 0 ||
      rule.conditions.every((condition) => evaluateCondition(log, condition));

    if (!allMatch) continue;

    let thresholdMet = true;
    if (rule.threshold?.count) {
      thresholdMet = checkThreshold(rule.id, rule.threshold);
    }

    if (thresholdMet) {
      const alert = await createOrUpdateAlert(io, {
        title: rule.name,
        service: log.service,
        severity: rule.severity,
        message: log.message,
        tags: log.tags,
        metadata: { ruleId: rule.id, logId: log.id },
      });
      alerts.push(alert);
    }
  }

  if (detectAnomaly(log)) {
    const alert = await createOrUpdateAlert(io, {
      title: 'Anomaly spike detected',
      service: log.service,
      severity: 'HIGH',
      message: `Spike in ${log.severity} logs for ${log.service}`,
      tags: ['anomaly'],
      metadata: { service: log.service },
    });
    alerts.push(alert);
  }

  return alerts;
};

const handleNewLog = async (io, log) => {
  if (io?.streams?.logNamespace) {
    io.streams.logNamespace.emit(STREAM_EVENTS.LOG, log);
  } else if (io) {
    io.emit(STREAM_EVENTS.LOG, log);
  }
  const alerts = await processRules(log, io);
  return alerts;
};

module.exports = { handleNewLog };


