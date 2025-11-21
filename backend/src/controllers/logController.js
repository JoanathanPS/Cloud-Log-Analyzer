const Log = require('../models/Log');
const { parseLog } = require('../utils/logParser');
const { handleNewLog } = require('../services/detectionService');

const createLog = (io) => async (req, res, next) => {
  try {
    const normalized = parseLog(req.body);
    const log = await Log.create(normalized);
    await handleNewLog(io, log);
    res.status(201).json(log);
  } catch (error) {
    next(error);
  }
};

const getLogs = async (req, res, next) => {
  try {
    const { severity, service, from, to, search, limit = 50 } = req.query;
    const query = {};

    if (severity) query.severity = severity.toUpperCase();
    if (service) query.service = service;
    if (from || to) {
      query.timestamp = {};
      if (from) query.timestamp.$gte = new Date(from);
      if (to) query.timestamp.$lte = new Date(to);
    }
    if (search) {
      query.$text = { $search: search };
    }

    const logs = await Log.find(query)
      .sort({ timestamp: -1 })
      .limit(Number(limit))
      .lean();

    res.json(logs);
  } catch (error) {
    next(error);
  }
};

const getLogStats = async (req, res, next) => {
  try {
    const now = new Date();
    const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);
    const stats = await Log.aggregate([
      { $match: { timestamp: { $gte: oneHourAgo } } },
      {
        $group: {
          _id: { service: '$service', severity: '$severity' },
          count: { $sum: 1 },
        },
      },
    ]);
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

module.exports = { createLog, getLogs, getLogStats };


