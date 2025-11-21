const express = require('express');
const auth = require('../middleware/auth');
const { createLog, getLogs, getLogStats } = require('../controllers/logController');

const buildLogRoutes = (io) => {
  const router = express.Router();
  router.post('/', createLog(io));
  router.get('/', auth, getLogs);
  router.get('/stats', auth, getLogStats);
  return router;
};

module.exports = buildLogRoutes;


