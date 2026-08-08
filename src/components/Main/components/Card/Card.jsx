import trashIcon from "../../../../images/Trash.png";
import heartIcon from "../../../../images/heart.svg";

export default function Card({ card, onCardClick }) {
  const { name, link, isLiked } = card;
  return (
    <li className="elements__item">
      <div className="elements__image-container">
        <img
          className="elements__image"
          src={link}
          alt={name}
          onClick={() => onCardClick(card)}
        />
        <button
          aria-label="Delete card"
          className="elements__delete-button"
          type="button"
        >
          {" "}
          <img src={trashIcon} alt="Eliminar" />
        </button>
      </div>
      <div className="elements__foot">
        <p className="elements__foot-text">{name}</p>
        <button
          aria-label="Like card"
          type="button"
          className="elements__foot-button"
        >
          <img src={heartIcon} alt="Like" className="elements__button-image" />
        </button>
      </div>
    </li>
  );
}
