import { useContext } from 'react';
import CurrentUserContext from '../../../../contexts/CurrentUserContext.js';

export default function Card({
  card,
  onCardClick,
  onCardLike,
  onCardDelete,
}) {
  const { currentUser } = useContext(CurrentUserContext);

  const {
    name,
    link,
    likes = [],
    owner,
  } = card;

  const isLiked = likes.some(
    (id) => id.toString() === currentUser._id
  );

  const isOwn = owner === currentUser._id;

  const likeButtonClassName = `card__like-button ${
    isLiked ? 'card__like-button_is-active' : ''
  }`;

  function handleLikeClick() {
    onCardLike(card);
  }

  function handleCardImageClick() {
    onCardClick(card);
  }

  function handleDeleteClick(event) {
    event.stopPropagation();
    onCardDelete(card);
  }

  return (
    <li className="card">
      {isOwn && (
        <button
          aria-label="Eliminar tarjeta"
          className="card__delete-button"
          type="button"
          onClick={handleDeleteClick}
        />
      )}

      <img
        className="card__image"
        src={link}
        alt={name}
        onClick={handleCardImageClick}
      />

      <div className="card__description">
        <h2 className="card__title">{name}</h2>

        <button
          aria-label="Me gusta"
          className={likeButtonClassName}
          type="button"
          onClick={handleLikeClick}
        />
      </div>
    </li>
  );
}