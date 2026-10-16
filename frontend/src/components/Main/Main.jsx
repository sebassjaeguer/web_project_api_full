import { useContext } from "react";

import Popup from "./components/Popup/Popup.jsx";
import Card from "./components/Card/Card.jsx";
import ImagePopup from "./components/ImagePopup/ImagePopup.jsx";
import NewCard from "./components/NewCard/NewCard.jsx";
import EditProfile from "./components/EditProfile/EditProfile.jsx";
import EditAvatar from "./components/Avatar/EditAvatar.jsx";
import RemoveCard from "./components/RemoveCard/RemoveCard.jsx";
import CurrentUserContext from "../../contexts/CurrentUserContext.js";

export default function Main({
  cards,
  popup,
  onOpenPopup,
  onClosePopup,
  onCardLike,
  onCardDelete,
  onAddPlaceSubmit,
}) {
  const { currentUser } = useContext(CurrentUserContext);

  const newCardPopup = {
    title: "Nuevo lugar",
    children: <NewCard onAddPlaceSubmit={onAddPlaceSubmit} />,
  };

  const editProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile />,
  };

  const editAvatarPopup = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar />,
  };

  function handleCardClick(card) {
    const imagePopup = {
      title: null,
      children: <ImagePopup card={card} />,
    };

    onOpenPopup(imagePopup);
  }

  function handleCardDelete(card) {
  const removeCardPopup = {
    title: "¿Estás seguro?",
    children: (
      <RemoveCard
        onConfirm={() => onCardDelete(card)}
      />
    ),
  };

  onOpenPopup(removeCardPopup);
}

  return (
    <main className="content">
      <section className="profile page__section">
        <button
          aria-label="Cambiar foto de perfil"
          className="profile__avatar-button"
          type="button"
          onClick={() => onOpenPopup(editAvatarPopup)}
        >
          <img
            alt="Avatar"
            className="profile__image"
            src={currentUser.avatar}
          />

          <span className="profile__avatar-edit-icon" />
        </button>

        <div className="profile__info">
          <h1 className="profile__title">
            {currentUser.name}
          </h1>

          <button
            aria-label="Editar perfil"
            className="profile__edit-button"
            type="button"
            onClick={() => onOpenPopup(editProfilePopup)}
          />

          <p className="profile__description">
            {currentUser.about}
          </p>
        </div>

        <button
          aria-label="Agregar tarjeta"
          className="profile__add-button"
          type="button"
          onClick={() => onOpenPopup(newCardPopup)}
        />
      </section>

      <section className="cards page__section">
        <ul className="cards__list">
          {cards.map((card) => (
            <Card
              key={card._id}
              card={card}
              onCardClick={handleCardClick}
              onCardLike={onCardLike}
              onCardDelete={handleCardDelete}
            />
          ))}
        </ul>
      </section>

      {popup && (
        <Popup
          onClose={onClosePopup}
          title={popup.title}
        >
          {popup.children}
        </Popup>
      )}
    </main>
  );
}