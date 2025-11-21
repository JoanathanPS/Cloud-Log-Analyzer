const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

let memoryServer;

const connect = (uri) =>
  mongoose.connect(uri, {
    autoIndex: true,
    serverSelectionTimeoutMS: 5000,
  });

const connectDB = async () => {
  mongoose.set('strictQuery', true);
  const mongoUri =
    process.env.MONGO_URI || 'mongodb://localhost:27017/cloudlog';
  const shouldForceMemory =
    (process.env.USE_IN_MEMORY_DB || '').toLowerCase() === 'true';

  try {
    if (!shouldForceMemory) {
      await connect(mongoUri);
      console.log(`MongoDB connected: ${mongoose.connection.host}`);
      return;
    }
    throw new Error('Forcing in-memory Mongo');
  } catch (error) {
    console.warn(
      'Mongo connection failed or in-memory requested, switching to MongoMemoryServer.',
      error.message
    );
    if (!memoryServer) {
      memoryServer = await MongoMemoryServer.create();
    }
    const memUri = memoryServer.getUri();
    await connect(memUri);
    console.log('MongoMemoryServer started for local/demo use.');
  }
};

module.exports = connectDB;


