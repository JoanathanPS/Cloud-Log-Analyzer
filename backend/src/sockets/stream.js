const { STREAM_EVENTS } = require('../utils/constants');

const registerSocketStreams = (io) => {
  const logNamespace = io.of('/stream/logs');
  const alertNamespace = io.of('/stream/alerts');

  const attach = (namespace, label) => {
    namespace.on('connection', (socket) => {
      console.log(`${label} client connected`, socket.id);
      socket.emit(STREAM_EVENTS.META, {
        message: `Connected to ${label}`,
        timestamp: new Date(),
      });
      socket.on('disconnect', () => console.log(`${label} client disconnected`, socket.id));
    });
  };

  attach(logNamespace, 'log stream');
  attach(alertNamespace, 'alert stream');

  io.streams = { logNamespace, alertNamespace };
  return io.streams;
};

module.exports = registerSocketStreams;


