import { useContext, useState } from "react";

import CurrentUserContext from "../../../../contexts/CurrentUserContext.js";

export default function EditProfile() {
  const { currentUser, handleUpdateUser } =
    useContext(CurrentUserContext);

  const [name, setName] = useState(currentUser.name);
  const [description, setDescription] = useState(currentUser.about);

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleDescriptionChange(event) {
    setDescription(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    handleUpdateUser({
      name,
      about: description,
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
        maxLength="40"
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
        maxLength="200"
        minLength="2"
        name="description"
        placeholder="Acerca de mí"
        required
        type="text"
        value={description}
        onChange={handleDescriptionChange}
      />

      <span className="description-input-error popup__input-error" />

      <button
        className="button popup__button"
        type="submit"
      >
        Guardar
      </button>
    </form>
  );
}