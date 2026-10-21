import { useContext, useState } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";

export default function EditProfile() {
  const { currentUser, handleUpdateUser } =
    useContext(CurrentUserContext);

  const [name, setName] = useState(currentUser.name);
  const [description, setDescription] = useState(currentUser.about);
  const [errorMessage, setErrorMessage] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleSubmit(event) {
  event.preventDefault();
  setErrorMessage("");

  if (
    name.trim().length < 2 ||
    name.length > 30 ||
    description.trim().length < 2 ||
    description.length > 30
  ) {
    setErrorMessage(
      "El nombre y la descripción deben tener entre 2 y 30 caracteres."
    );
    return;
  }

  handleUpdateUser({
    name,
    about: description,
  }).catch((error) => {
    setErrorMessage(
      error.message || "No se pudo actualizar el perfil. Inténtalo de nuevo."
    );
  });
}

  return (
    <form
      className="popup__form"
      id="edit-profile-form"
      name="edit-profile-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <input
        className="popup__input popup__input_type_name"
        id="name"
        maxLength="30"
        minLength="2"
        name="name"
        placeholder="Nombre"
        required
        type="text"
        value={name}
        onChange={handleNameChange}
      />

      <span className="name-input-error popup__input-error" />

      <input
        className="popup__input popup__input_type_description"
        id="description"
        maxLength="30"
        minLength="2"
        name="description"
        placeholder="Acerca de mí"
        required
        type="text"
        value={description}
        onChange={handleDescriptionChange}
      />

      <span className="description-input-error popup__input-error" />
      
      {errorMessage && (
  <span
    className="popup__input-error popup__input-error_visible"
    role="alert"
  >
    {errorMessage}
  </span>
)}

      <button
        className="button popup__button"
        type="submit"
      >
        Guardar
      </button>
    </form>
  );
}