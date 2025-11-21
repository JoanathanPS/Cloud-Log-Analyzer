/* eslint-disable no-console */
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Service = require('../models/Service');
const DetectionRule = require('../models/DetectionRule');
const Log = require('../models/Log');
const Alert = require('../models/Alert');

const generateTimestamp = (minutesAgo) => {
  const date = new Date();
  date.setMinutes(date.getMinutes() - minutesAgo);
  return date;
};

const seed = async () => {
  await connectDB();

  await Promise.all([
    User.deleteMany({}),
    Service.deleteMany({}),
    DetectionRule.deleteMany({}),
    Log.deleteMany({}),
    Alert.deleteMany({}),
  ]);

  const [admin] = await User.create([
    { name: 'Admin', email: 'admin@example.com', password: 'Password123!' },
  ]);

  const services = await Service.create([
    { name: 'auth-service', description: 'Handles user authentication and authorization' },
    { name: 'billing-service', description: 'Manages payment processing and billing logic' },
    { name: 'web-frontend', description: 'User-facing web application' },
    { name: 'api-gateway', description: 'API gateway and routing service' },
    { name: 'notification-service', description: 'Email and SMS notification delivery' },
    { name: 'database-service', description: 'Database connection pool and query service' },
  ]);

  await DetectionRule.create([
    {
      name: 'Auth errors spike',
      service: 'auth-service',
      severity: 'HIGH',
      conditions: [{ type: 'contains', field: 'message', value: 'failed login' }],
      threshold: { count: 5, intervalSeconds: 60 },
      enabled: true,
    },
    {
      name: 'Payment gateway failure',
      service: 'billing-service',
      severity: 'CRITICAL',
      conditions: [{ type: 'regex', field: 'message', value: 'timeout|failed|error' }],
      threshold: { count: 3, intervalSeconds: 120 },
      enabled: true,
    },
    {
      name: 'Database connection pool exhausted',
      service: 'database-service',
      severity: 'HIGH',
      conditions: [{ type: 'contains', field: 'message', value: 'connection pool' }],
      threshold: { count: 2, intervalSeconds: 30 },
      enabled: true,
    },
    {
      name: 'API rate limit exceeded',
      service: 'api-gateway',
      severity: 'MEDIUM',
      conditions: [{ type: 'contains', field: 'message', value: 'rate limit' }],
      threshold: { count: 10, intervalSeconds: 60 },
      enabled: true,
    },
  ]);

  // Generate rich demo logs with realistic timestamps
  const demoLogs = [
    // Recent errors (last 5 minutes)
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials for user admin@example.com', tags: ['security', 'authentication'], timestamp: generateTimestamp(2) },
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials for user user@test.com', tags: ['security', 'authentication'], timestamp: generateTimestamp(3) },
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials for user demo@demo.com', tags: ['security', 'authentication'], timestamp: generateTimestamp(4) },
    { service: 'billing-service', severity: 'ERROR', message: 'Payment gateway timeout after 5s retry for transaction ID: TXN-12345', tags: ['payment', 'timeout'], timestamp: generateTimestamp(1) },
    { service: 'billing-service', severity: 'ERROR', message: 'Payment gateway failed: insufficient funds for account ACC-789', tags: ['payment', 'failure'], timestamp: generateTimestamp(2) },
    { service: 'api-gateway', severity: 'ERROR', message: 'Rate limit exceeded for IP 192.168.1.100 - 100 requests in 60s', tags: ['rate-limit', 'security'], timestamp: generateTimestamp(1) },
    { service: 'database-service', severity: 'ERROR', message: 'Connection pool exhausted: 50/50 connections in use', tags: ['database', 'pool'], timestamp: generateTimestamp(3) },
    
    // Warnings (last 15 minutes)
    { service: 'billing-service', severity: 'WARN', message: 'Payment gateway timeout after 3s retry for transaction ID: TXN-12346', tags: ['payment', 'timeout'], timestamp: generateTimestamp(8) },
    { service: 'notification-service', severity: 'WARN', message: 'Email delivery delayed: SMTP server response time > 2s', tags: ['notification', 'email'], timestamp: generateTimestamp(10) },
    { service: 'web-frontend', severity: 'WARN', message: 'Slow page load detected: /dashboard took 3.2s to render', tags: ['performance', 'frontend'], timestamp: generateTimestamp(12) },
    { service: 'api-gateway', severity: 'WARN', message: 'High request latency: p95 response time 850ms', tags: ['performance', 'latency'], timestamp: generateTimestamp(14) },
    { service: 'auth-service', severity: 'WARN', message: 'Unusual login pattern detected: 5 attempts from IP 203.0.113.42', tags: ['security', 'pattern'], timestamp: generateTimestamp(6) },
    { service: 'database-service', severity: 'WARN', message: 'Query execution time exceeded threshold: SELECT * FROM users took 1.5s', tags: ['database', 'performance'], timestamp: generateTimestamp(9) },
    
    // Info logs (last hour)
    { service: 'web-frontend', severity: 'INFO', message: 'User session created successfully for user ID: 12345', tags: ['session'], timestamp: generateTimestamp(20) },
    { service: 'auth-service', severity: 'INFO', message: 'User logged in successfully: admin@example.com', tags: ['authentication'], timestamp: generateTimestamp(25) },
    { service: 'billing-service', severity: 'INFO', message: 'Payment processed successfully: transaction ID TXN-12347, amount $99.99', tags: ['payment'], timestamp: generateTimestamp(30) },
    { service: 'notification-service', severity: 'INFO', message: 'Email sent successfully: order confirmation to customer@example.com', tags: ['notification'], timestamp: generateTimestamp(35) },
    { service: 'api-gateway', severity: 'INFO', message: 'API request processed: GET /api/users/12345, status 200, latency 45ms', tags: ['api'], timestamp: generateTimestamp(40) },
    { service: 'web-frontend', severity: 'INFO', message: 'User visited dashboard page', tags: ['navigation'], timestamp: generateTimestamp(45) },
    { service: 'auth-service', severity: 'INFO', message: 'Token refresh successful for user ID: 12345', tags: ['authentication'], timestamp: generateTimestamp(50) },
    { service: 'database-service', severity: 'INFO', message: 'Database query executed: SELECT * FROM orders WHERE user_id = 12345, rows: 5', tags: ['database'], timestamp: generateTimestamp(55) },
    
    // More recent errors to trigger alerts
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials for user hacker@evil.com', tags: ['security', 'authentication'], timestamp: generateTimestamp(0.5) },
    { service: 'auth-service', severity: 'ERROR', message: 'Failed login attempt: invalid credentials for user test@test.com', tags: ['security', 'authentication'], timestamp: generateTimestamp(1) },
    { service: 'billing-service', severity: 'ERROR', message: 'Payment gateway timeout after 5s retry for transaction ID: TXN-12348', tags: ['payment', 'timeout'], timestamp: generateTimestamp(0.3) },
    { service: 'api-gateway', severity: 'ERROR', message: 'Rate limit exceeded for IP 192.168.1.101 - 150 requests in 60s', tags: ['rate-limit', 'security'], timestamp: generateTimestamp(0.2) },
  ];

  await Log.create(demoLogs);

  // Create some active alerts based on the logs
  await Alert.create([
    {
      title: 'Auth errors spike',
      service: 'auth-service',
      severity: 'HIGH',
      message: 'Multiple failed login attempts detected',
      dedupeKey: 'auth-service::auth errors spike',
      occurrences: 5,
      status: 'active',
      tags: ['security', 'authentication'],
      lastTriggeredAt: generateTimestamp(1),
    },
    {
      title: 'Payment gateway failure',
      service: 'billing-service',
      severity: 'CRITICAL',
      message: 'Payment gateway timeout after 5s retry for transaction ID: TXN-12345',
      dedupeKey: 'billing-service::payment gateway failure',
      occurrences: 3,
      status: 'active',
      tags: ['payment', 'timeout'],
      lastTriggeredAt: generateTimestamp(0.3),
    },
    {
      title: 'API rate limit exceeded',
      service: 'api-gateway',
      severity: 'MEDIUM',
      message: 'Rate limit exceeded for IP 192.168.1.100',
      dedupeKey: 'api-gateway::api rate limit exceeded',
      occurrences: 2,
      status: 'active',
      tags: ['rate-limit', 'security'],
      lastTriggeredAt: generateTimestamp(0.2),
    },
    {
      title: 'Anomaly spike detected',
      service: 'auth-service',
      severity: 'HIGH',
      message: 'Spike in ERROR logs for auth-service',
      dedupeKey: 'auth-service::anomaly spike detected',
      occurrences: 1,
      status: 'active',
      tags: ['anomaly'],
      lastTriggeredAt: generateTimestamp(0.5),
    },
    {
      title: 'Database connection pool exhausted',
      service: 'database-service',
      severity: 'HIGH',
      message: 'Connection pool exhausted: 50/50 connections in use',
      dedupeKey: 'database-service::database connection pool exhausted',
      occurrences: 1,
      status: 'acknowledged',
      tags: ['database', 'pool'],
      lastTriggeredAt: generateTimestamp(3),
    },
  ]);

  console.log('Seed data created. Admin login: admin@example.com / Password123!');
  console.log(`Created ${demoLogs.length} demo logs, ${services.length} services, ${(await DetectionRule.find()).length} detection rules, and ${(await Alert.find()).length} alerts.`);
  await mongoose.connection.close();
};

seed().catch((err) => {
  console.error(err);
  process.exit(1);
});
