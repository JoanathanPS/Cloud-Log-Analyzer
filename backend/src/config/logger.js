const morgan = require('morgan');

const stream = {
  write: (message) => console.log(message.trim()),
};

const skip = () =>
  process.env.NODE_ENV === 'test' || process.env.NODE_ENV === 'production';

module.exports = () => morgan('dev', { stream, skip });


