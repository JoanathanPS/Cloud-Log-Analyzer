const swaggerJsDoc = require('swagger-jsdoc');

const buildSwaggerSpec = () =>
  swaggerJsDoc({
    definition: {
      openapi: '3.0.0',
      info: {
        title: 'Cloud Log Analyzer API',
        version: '1.0.0',
      },
    },
    apis: [],
  });

module.exports = { buildSwaggerSpec };


