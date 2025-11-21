const { SEVERITIES } = require('./constants');

const normalizeSeverity = (severity = 'INFO') => {
  const upper = severity.toUpperCase();
  return SEVERITIES.includes(upper) ? upper : 'INFO';
};

const parseLog = (payload = {}) => {
  const timestamp = payload.timestamp ? new Date(payload.timestamp) : new Date();

  return {
    raw: payload,
    timestamp,
    service: payload.service || 'unknown-service',
    severity: normalizeSeverity(payload.severity),
    message: payload.message || '',
    metadata: payload.metadata || {},
    tags: payload.tags || [],
    hashKey: payload.hashKey || null,
  };
};

module.exports = { parseLog, normalizeSeverity };


