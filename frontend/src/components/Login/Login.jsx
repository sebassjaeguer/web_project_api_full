import { useState } from 'react';
import { Link } from 'react-router-dom';

function Login({ onLogin, errorMessage }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();

    onLogin(email, password);
  };

  return (
    <main className="auth">
      <h2 className="auth__title">Iniciar sesión</h2>

      <form className="auth__form" onSubmit={handleSubmit}>
        <input
          className="auth__input"
          type="email"
          placeholder="Correo electrónico"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
        />

        <input
          className="auth__input"
          type="password"
          placeholder="Contraseña"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
        />
        {errorMessage && (
  <p className="auth__error" role="alert">
    {errorMessage}
  </p>
)}

        <button className="auth__button" type="submit">
          Iniciar sesión
        </button>
      </form>

      <p className="auth__text">
        ¿Aún no eres miembro?{' '}
        <Link className="auth__link" to="/signup">
          Regístrate aquí
        </Link>
      </p>
    </main>
  );
}

export default Login;