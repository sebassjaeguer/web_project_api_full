import { useState } from "react";

export default function NewCard({ onAddPlaceSubmit }) {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");

  function handleNameChange(event) {
    setName(event.target.value);
  }

  function handleLinkChange(event) {
    setLink(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();

    onAddPlaceSubmit({
      name,
      link,
    });
  }

  return (
    <form
      className="popup__form"
      name="new-card-form"
      id="new-card-form"
      noValidate
      onSubmit={handleSubmit}
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_card-name"
          id="place-name"
          maxLength="30"
          minLength="2"
          name="place-name"
          placeholder="Título"
          required
          type="text"
          value={name}
          onChange={handleNameChange}
        />

        <span className="place-name-input-error popup__input-error" />
      </label>

      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="link"
          name="link"
          placeholder="Enlace a la imagen"
          required
          type="url"
          value={link}
          onChange={handleLinkChange}
        />

        <span className="link-input-error popup__input-error" />
      </label>

      <button
        className="button popup__button"
        type="submit"
      >
        Crear
      </button>
    </form>
  );
}