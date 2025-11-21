require('dotenv').config();
const http = require('http');
const socketio = require('socket.io');
const connectDB = require('./config/db');
const createApp = require('./app');
const registerSocketStreams = require('./sockets/stream');
const bootstrapSeed = require('./seed/bootstrap');

const PORT = process.env.PORT || 5000;

const bootstrap = async () => {
  await connectDB();
  await bootstrapSeed();

  const server = http.createServer();
  const io = new socketio.Server(server, {
    cors: { origin: process.env.FRONTEND_URL || '*' },
  });

  const app = createApp(io);
  server.on('request', app);

  registerSocketStreams(io);

  server.listen(PORT, () => console.log(`API running on port ${PORT}`));
};

bootstrap();


