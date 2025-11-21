const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const swaggerUi = require('swagger-ui-express');
const logger = require('./config/logger');
const errorHandler = require('./middleware/errorHandler');
const authRoutes = require('./routes/authRoutes');
const buildLogRoutes = require('./routes/logRoutes');
const buildAlertRoutes = require('./routes/alertRoutes');
const ruleRoutes = require('./routes/ruleRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const { limiter } = require('./middleware/rateLimiter');
const { buildSwaggerSpec } = require('./utils/swagger');

const createApp = (io) => {
  const app = express();

  app.use(cors({ origin: process.env.FRONTEND_URL || '*' }));
  app.use(helmet());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));

  if (process.env.NODE_ENV !== 'test') {
    app.use(logger());
  }

  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date() });
  });

  app.use('/api/login', authRoutes);
  app.use('/api/logs', limiter, buildLogRoutes(io));
  app.use('/api/alerts', buildAlertRoutes(io));
  app.use('/api/rules', ruleRoutes);
  app.use('/api/services', serviceRoutes);

  const swaggerSpec = buildSwaggerSpec();
  app.use('/api/docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

  app.use(errorHandler);

  return app;
};

module.exports = createApp;

