import { useEffect } from "react";

export default function Popup({ onClose, title, children }) {

  useEffect(() => {

    function handleEscape(event) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };

  }, [onClose]);

  const popupContentClassName = `popup__content ${
    title ? "" : "popup__content_content_image"
  }`;

  return (
    <div
      className="popup popup_is-opened"
      onClick={onClose}
    >
      <div
        className={popupContentClassName}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          aria-label="Cerrar ventana emergente"
          className="popup__close"
          type="button"
          onClick={onClose}
        />

        {title && <h3 className="popup__title">{title}</h3>}

        {children}
      </div>
    </div>
  );
}