import successIcon from '../../images/success-icon.svg';
import errorIcon from '../../images/error-icon.svg';

function InfoTooltip({ isOpen, onClose, isSuccess, message }) {
  return (
    <div className={`popup ${isOpen ? 'popup_is-opened' : ''}`}>
      <div className="popup__content info-tooltip">
        <button
          className="popup__close"
          type="button"
          onClick={onClose}
          aria-label="Cerrar"
        />

        <img
          className="info-tooltip__icon"
          src={isSuccess ? successIcon : errorIcon}
          alt={isSuccess ? 'Registro exitoso' : 'Error de registro'}
        />

        <h2 className="info-tooltip__title">
  {message}
</h2>
      </div>
    </div>
  );
}
export default InfoTooltip;