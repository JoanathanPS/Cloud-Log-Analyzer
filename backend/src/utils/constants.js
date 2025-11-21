const SEVERITIES = ['INFO', 'WARN', 'ERROR'];

const ALERT_SEVERITIES = ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'];

const STREAM_EVENTS = {
  LOG: 'stream:log',
  ALERT: 'stream:alert',
  META: 'stream:meta',
};

module.exports = { SEVERITIES, ALERT_SEVERITIES, STREAM_EVENTS };


