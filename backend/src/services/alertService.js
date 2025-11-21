const Alert = require('../models/Alert');
const { STREAM_EVENTS } = require('../utils/constants');

const buildDedupeKey = ({ service, title }) =>
  `${service || 'any'}::${title.toLowerCase()}`;

const broadcastAlert = (io, alert) => {
  if (io?.streams?.alertNamespace) {
    io.streams.alertNamespace.emit(STREAM_EVENTS.ALERT, alert);
  } else if (io) {
    io.emit(STREAM_EVENTS.ALERT, alert);
  }
};

const createOrUpdateAlert = async (io, payload) => {
  const dedupeKey = buildDedupeKey(payload);

  const existing = await Alert.findOne({ dedupeKey });
  if (existing) {
    existing.occurrences += 1;
    existing.lastTriggeredAt = new Date();
    existing.status = 'active';
    await existing.save();
    broadcastAlert(io, existing);
    return existing;
  }

  const alert = await Alert.create({ ...payload, dedupeKey });
  broadcastAlert(io, alert);
  return alert;
};

module.exports = { createOrUpdateAlert };


