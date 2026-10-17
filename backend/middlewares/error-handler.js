const { isCelebrateError } = require('celebrate');

module.exports = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let { statusCode } = err;
  let { message } = err;

  if (isCelebrateError(err)) {
    statusCode = 400;
    message = 'Datos inválidos';
  }

  if (err.name === 'ValidationError' || err.name === 'CastError') {
    statusCode = 400;
    message = 'Datos inválidos';
  }

  if (err.name === 'DocumentNotFoundError') {
    statusCode = 404;
    message = 'Recurso solicitado no encontrado';
  }

  if (!statusCode) {
    statusCode = 500;
  }

  if (statusCode === 500) {
    message = 'An error has ocurred on the server';
  }

  return res.status(statusCode).send({ message });
};
