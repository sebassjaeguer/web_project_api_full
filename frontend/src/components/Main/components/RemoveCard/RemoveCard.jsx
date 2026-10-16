
export default function RemoveCard({ onConfirm }) {
  function handleSubmit(event) {
    event.preventDefault();
    onConfirm();
  }

  return (
    <form
      className="popup__form"
      id="remove-card-form"
      name="remove-card-form"
      onSubmit={handleSubmit}
    >
      <button
        className="button popup__button popup__button_type_confirmation"
        type="submit"
      >
        Sí
      </button>
    </form>
  );
}

