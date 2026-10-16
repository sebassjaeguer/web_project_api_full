const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../utils/config');
const UnauthorizedError = require('../errors/unauthorized-err');

module.exports = (req, res, next) => {
  const { authorization } = req.headers;

  if (!authorization || !authorization.startsWith('Bearer ')) {
    return next(new UnauthorizedError('Se requiere autorización'));
  }

  const token = authorization.replace('Bearer ', '');

  try {
    const payload = jwt.verify(token, jwtSecret);

    req.user = payload;
    return next();
  } catch (err) {
    return next(new UnauthorizedError('Token inválido o caducado'));
  }
};
