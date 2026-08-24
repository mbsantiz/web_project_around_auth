import trashIcon from "../../../../images/Trash.png";
import heartIcon from "../../../../images/heart.svg";
import heartIconFilled from "../../../../images/hearthfilled.png";

export default function Card({ card, onCardClick, onCardLike, onCardDelete }) {
  const { name, link, isLiked } = card;

  const cardLikeButtonClassName = `elements__foot-button ${
    isLiked ? "elements__foot-button_active" : ""
  }`;

  const cardLikeButtonImage = isLiked ? heartIconFilled : heartIcon;

  async function handleLikeClick(card) {
    onCardLike(card);
  }

  async function handleCardDelete(card) {
    onCardDelete(card);
  }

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
          onClick={() => handleCardDelete(card)}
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
          onClick={() => handleLikeClick(card)}
          className={cardLikeButtonClassName}
        >
          <img
            src={cardLikeButtonImage}
            alt="Like"
            className="elements__button-image"
          />
        </button>
      </div>
    </li>
  );
}
