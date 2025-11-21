const express = require('express');
const auth = require('../middleware/auth');
const {
  getAlerts,
  acknowledgeAlert,
  resolveAlert,
  triggerTestAlert,
} = require('../controllers/alertController');

const buildAlertRoutes = (io) => {
  const router = express.Router();
  router.get('/', auth, getAlerts);
  router.patch('/:id/ack', auth, acknowledgeAlert);
  router.patch('/:id/resolve', auth, resolveAlert);
  router.post('/test', auth, triggerTestAlert(io));
  return router;
};

module.exports = buildAlertRoutes;


