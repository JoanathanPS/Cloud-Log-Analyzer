const Alert = require('../models/Alert');
const { createOrUpdateAlert } = require('../services/alertService');

const getAlerts = async (req, res, next) => {
  try {
    const { status, severity, limit = 100 } = req.query;
    const query = {};
    if (status) query.status = status;
    if (severity) query.severity = severity;

    const alerts = await Alert.find(query)
      .sort({ updatedAt: -1 })
      .limit(Number(limit));

    res.json(alerts);
  } catch (error) {
    next(error);
  }
};

const acknowledgeAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { status: 'acknowledged' },
      { new: true }
    );
    res.json(alert);
  } catch (error) {
    next(error);
  }
};

const resolveAlert = async (req, res, next) => {
  try {
    const alert = await Alert.findByIdAndUpdate(
      req.params.id,
      { status: 'resolved' },
      { new: true }
    );
    res.json(alert);
  } catch (error) {
    next(error);
  }
};

const triggerTestAlert = (io) => async (req, res, next) => {
  try {
    const alert = await createOrUpdateAlert(io, {
      title: 'Test Alert',
      service: 'demo-service',
      severity: 'MEDIUM',
      message: 'This is a test alert triggered manually',
    });
    res.status(201).json(alert);
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAlerts,
  acknowledgeAlert,
  resolveAlert,
  triggerTestAlert,
};


