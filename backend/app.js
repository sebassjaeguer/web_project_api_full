const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const { errors } = require('celebrate');

require('dotenv').config();

const app = express();

const { PORT = 3000 } = process.env;

const { createUser, login } = require('./controllers/users');

const usersRouter = require('./routes/users');
const cardsRouter = require('./routes/cards');

const auth = require('./middlewares/auth');

const {
  validateSignup,
  validateSignin,
} = require('./middlewares/validation');

const {
  requestLogger,
  errorLogger,
} = require('./middlewares/logger');

const errorHandler = require('./middlewares/error-handler');
const NotFoundError = require('./errors/not-found-err');

const mongoUrl = process.env.MONGO_URL
  || 'mongodb://127.0.0.1:27017/aroundb';

app.use(cors());
app.use(express.json());

app.use(requestLogger);

app.post('/signin', validateSignin, login);
app.post('/signup', validateSignup, createUser);

app.use(auth);
app.get('/crash-test', () => {
  setTimeout(() => {
    throw new Error('Server crash test');
  }, 0);
});

app.use(usersRouter);
app.use(cardsRouter);

app.use((req, res, next) => {
  next(new NotFoundError('Recurso solicitado no encontrado'));
});

app.use(errors());

app.use(errorLogger);

app.use(errorHandler);

mongoose.connect(mongoUrl)
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor ejecutándose en el puerto ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Error de conexión a MongoDB:', err);
    process.exit(1);
  });
