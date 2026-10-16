import { useContext, useRef } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";

export default function EditAvatar() {
  const { handleUpdateAvatar } =
    useContext(CurrentUserContext);

  const avatarRef = useRef();

  function handleSubmit(event) {
    event.preventDefault();

    handleUpdateAvatar({
      avatar: avatarRef.current.value,
    });
  }

  return (
    <form
      className="popup__form"
      id="avatar-form"
      name="avatar-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className="popup__input"
        id="avatar"
        name="avatar"
        placeholder="Enlace a la imagen"
        required
        type="url"
        ref={avatarRef}
      />

      <span className="avatar-input-error popup__input-error" />

      <button
        className="button popup__button"
        type="submit"
      >
        Guardar
      </button>
    </form>
  );
}