import { Link, useLocation } from 'react-router-dom';
import logo from '../../images/logo.svg';

export default function Header({
  currentUser,
  loggedIn,
  onSignOut,
}) {
  const location = useLocation();

  return (
    <header className="header page__section">
      <img
        src={logo}
        alt="Logotipo de Around The U.S."
        className="logo header__logo"
      />

      <div className="header__auth">
        {loggedIn ? (
          <>
            <p className="header__email">
              {currentUser?.email}
            </p>

            <button
              className="header__logout"
              type="button"
              onClick={onSignOut}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            className="header__link"
            to={location.pathname === '/signup' ? '/signin' : '/signup'}
          >
            {location.pathname === '/signup'
              ? 'Inicia sesión'
              : 'Regístrate'}
          </Link>
        )}
      </div>
    </header>
  );
}