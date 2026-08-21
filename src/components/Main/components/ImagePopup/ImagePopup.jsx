import Popup from "../Popup/Popup";

export default function ImagePopup({ card, onClose }) {
  return (
    <Popup onClose={onClose}>
      <img className="popup-image__photo" src={card.link} alt={card.name} />
      <p className="popup-image__caption">{card.name}</p>
    </Popup>
  );
}
