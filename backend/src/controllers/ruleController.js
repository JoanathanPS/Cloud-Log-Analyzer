const DetectionRule = require('../models/DetectionRule');

const getRules = async (req, res, next) => {
  try {
    const rules = await DetectionRule.find().sort({ createdAt: -1 });
    res.json(rules);
  } catch (error) {
    next(error);
  }
};

const createRule = async (req, res, next) => {
  try {
    const rule = await DetectionRule.create(req.body);
    res.status(201).json(rule);
  } catch (error) {
    next(error);
  }
};

const updateRule = async (req, res, next) => {
  try {
    const rule = await DetectionRule.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    res.json(rule);
  } catch (error) {
    next(error);
  }
};

const deleteRule = async (req, res, next) => {
  try {
    await DetectionRule.findByIdAndDelete(req.params.id);
    res.status(204).end();
  } catch (error) {
    next(error);
  }
};

module.exports = { getRules, createRule, updateRule, deleteRule };


