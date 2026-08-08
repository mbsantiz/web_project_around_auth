import closeIcon from "../../../../images/CloseIcon.png";

export default function ImagePopup({ card, onClose }) {
  return (
    <div className="popup popup-image">
      <div className="popup-image__container">
        <button className="popup__close popup-image__close" onClick={onClose}>
          <img src={closeIcon} alt="Cerrar" />
        </button>
        <img className="popup-image__photo" src={card.link} alt={card.name} />
        <p className="popup-image__caption">{card.name}</p>
      </div>
    </div>
  );
}
