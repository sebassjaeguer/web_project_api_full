import { register, authorize, checkToken } from "../utils/auth";
import { useEffect, useState } from "react";
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import Header from "./Header/Header.jsx";
import Main from "./Main/Main.jsx";
import Footer from "./Footer/Footer.jsx";

import { api } from "../utils/api.js";
import CurrentUserContext from "../contexts/CurrentUserContext.js";

import Login from './Login/Login';
import Register from './Register/Register';
import ProtectedRoute from './ProtectedRoute/ProtectedRoute';
import InfoTooltip from './InfoTooltip/InfoTooltip';
export default function App() {
  const navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);
 const [loggedIn, setLoggedIn] = useState(false);
const [isCheckingToken, setIsCheckingToken] = useState(true);
const [loginError, setLoginError] = useState('');
  const [infoTooltip, setInfoTooltip] = useState({
  isOpen: false,
  isSuccess: false,
  message: '',
});
  
useEffect(() => {
  if (!loggedIn) return;

  api.getInitialData()
    .then(([user, initialCards]) => {
      setCurrentUser(user);
      setCards(initialCards);
    })
    .catch((error) => {
      console.error(error);
    });
}, [loggedIn]);

useEffect(() => {
  const token = localStorage.getItem('jwt');

  if (!token) {
    setIsCheckingToken(false);
    return;
  }

  checkToken(token)
    .then((user) => {
      setCurrentUser(user);
      setLoggedIn(true);
    })
    .catch(() => {
      localStorage.removeItem('jwt');
      setLoggedIn(false);
    })
    .finally(() => {
      setIsCheckingToken(false);
    });
}, []);

const handleRegister = (email, password) => {
  register(email, password)
    .then(() => {
      setInfoTooltip({
        isOpen: true,
        isSuccess: true,
        message: '¡Correcto! Te has registrado correctamente.',
      });
    })
    .catch((error) => {
      setInfoTooltip({
        isOpen: true,
        isSuccess: false,
        message: error.status === 409
          ? 'Este correo electrónico ya está registrado.'
          : error.message || 'No se pudo completar el registro.',
      });
    });
};

const handleLogin = (email, password) => {
  setLoginError('');

  authorize(email, password)
    .then(({ token }) => {
      localStorage.setItem('jwt', token);
      return checkToken(token);
    })
    .then((user) => {
      setCurrentUser(user);
      setLoggedIn(true);
      setLoginError('');
      navigate('/');
    })
    .catch((error) => {
      setLoginError(
        error.status === 401
          ? 'Correo electrónico o contraseña incorrectos.'
          : error.message || 'No se pudo iniciar sesión.'
      );
    });
};

const handleSignOut = () => {
  localStorage.removeItem('jwt');

  setLoggedIn(false);
  setCurrentUser({});
  setCards([]);

  navigate('/signin');
};

  function handleOpenPopup(selectedPopup) {
    setPopup(selectedPopup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  async function handleCardLike(card) {
  const isLiked = card.likes.some(
    (id) => id.toString() === currentUser._id
  );

  api.changeLikeCardStatus(card._id, !isLiked)
    .then((newCard) => {
      setCards((state) =>
        state.map((currentCard) =>
          currentCard._id === card._id
            ? newCard
            : currentCard
        )
      );
    })
    .catch((error) => console.error(error));
}

async function handleCardDelete(card) {
  await api
    .deleteCard(card._id)
    .then(() => {
      setCards((state) =>
        state.filter((currentCard) => currentCard._id !== card._id)
      );

      handleClosePopup();
    })
    .catch((error) => console.error(error));
}

  function handleUpdateUser(data) {
    api
      .updateUserInfo(data)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleUpdateAvatar(data) {
    api
      .updateAvatar(data.avatar)
      .then((newData) => {
        setCurrentUser(newData);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  function handleAddPlaceSubmit(data) {
    api
      .addCard(data)
      .then((newCard) => {
        setCards([newCard, ...cards]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }
  const handleCloseInfoTooltip = () => {
  const registrationSucceeded = infoTooltip.isSuccess;

  setInfoTooltip({
    isOpen: false,
    isSuccess: false,
  });

  if (registrationSucceeded) {
    navigate('/signin');
  }
};
if (isCheckingToken) {
  return null;
}

return (
    <>
      <Header
        currentUser={currentUser}
        loggedIn={loggedIn}
        onSignOut={handleSignOut}
      />
      <Routes>
        <Route
  path="/signin"
  element={
    <Login
      onLogin={handleLogin}
      errorMessage={loginError}
    />
  }
/>

        <Route
          path="/signup"
          element={<Register onRegister={handleRegister} />}
        />

        <Route
          path="/"
          element={
            <ProtectedRoute loggedIn={loggedIn}>
              <CurrentUserContext.Provider
                value={{
                  currentUser,
                  handleUpdateUser,
                  handleUpdateAvatar,
                }}
              >
                <div className="page__content">
                  <Main
                    cards={cards}
                    popup={popup}
                    onOpenPopup={handleOpenPopup}
                    onClosePopup={handleClosePopup}
                    onCardLike={handleCardLike}
                    onCardDelete={handleCardDelete}
                    onAddPlaceSubmit={handleAddPlaceSubmit}
                  />

                  <Footer />
                </div>
              </CurrentUserContext.Provider>
            </ProtectedRoute>
          }
        />
        <Route
  path="*"
  element={
    <Navigate
      to={loggedIn ? '/' : '/signin'}
      replace
    />
  }
/>
      </Routes>

      <InfoTooltip
  isOpen={infoTooltip.isOpen}
  isSuccess={infoTooltip.isSuccess}
  message={infoTooltip.message}
  onClose={handleCloseInfoTooltip}
/>
    </>
  );
}