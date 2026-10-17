
const winston = require('winston');
const expressWinston = require('express-winston');

const requestLogger = expressWinston.logger({
  transports: [
    new winston.transports.File({ filename: 'request.log' }),
  ],
  format: winston.format.json(),
  requestWhitelist: [
    'url',
    'method',
    'httpVersion',
    'originalUrl',
    'query',
  ],
  responseWhitelist: [
    'statusCode',
  ],
});

const errorLogger = expressWinston.errorLogger({
  transports: [
    new winston.transports.File({ filename: 'error.log' }),
  ],
  format: winston.format.json(),
  requestWhitelist: [
    'url',
    'method',
    'httpVersion',
    'originalUrl',
  ],
});

module.exports = {
  requestLogger,
  errorLogger,
};
