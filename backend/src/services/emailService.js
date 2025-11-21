const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 587,
  secure: false,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendAlertEmail = async (alert) => {
  if (!process.env.EMAIL_USER) {
    console.log('Email credentials missing, skipping alert email.');
    return;
  }
  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.EMAIL_USER,
    subject: `[${alert.severity}] ${alert.title}`,
    text: alert.message,
  });
};

module.exports = { sendAlertEmail };


