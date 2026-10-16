const jwtSecret = process.env.JWT_SECRET
  || (process.env.NODE_ENV !== 'production' ? 'development-secret-key' : null);

module.exports = { jwtSecret };
