import pencil from "../../images/pencil.png";
import plusButton from "../../images/+.png";
import NewCard from "./components/NewCard/NewCard";
import EditProfile from "./components/EditProfile/EditProfile";
import EditAvatar from "./components/EditAvatar/EditAvatar";
import { useState } from "react";
import Popup from "./components/Popup/Popup";
import Card from "./components/Card/Card";
import ImagePopup from "./components/ImagePopup/ImagePopup";
import RemoveCard from "./components/RemoveCard/RemoveCard";
import { useContext } from "react";
import CurrentUserContext from "../../contexts/CurrentUserContext";

export default function Main({
  cards,
  onCardLike,
  onCardDelete,
  openPopup,
  closePopup,
  onUpdateProfile,
  onUpdateAvatar,
  onAddCard,
}) {
  const currentUser = useContext(CurrentUserContext);
  const [selectedCard, setSelectedCard] = useState(null);
  const newCardPopup = {
    title: "Nuevo lugar",
    children: <NewCard onAddCard={onAddCard} />,
  };
  const editProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile onUpdateProfile={onUpdateProfile} />,
  };
  const editAvatarPopup = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar onUpdateAvatar={onUpdateAvatar} />,
  };

  const removeCardPopup = {
    title: "¿Estás seguro?",
    children: <RemoveCard />,
  };

  return (
    <main>
      <section className="cover">
        <div className="cover__container">
          <div
            className="cover__avatar"
            onClick={() => openPopup(editAvatarPopup)}
          >
            <img
              src={currentUser.avatar}
              alt="Foto de perfil"
              className="cover__container-image"
            />

            <img
              src={pencil}
              alt="Editar avatar"
              className="cover__avatar-edit"
            />
          </div>

          <div className="cover__text">
            <div className="cover__info">
              <h2 className="cover__name cover__container__info-name">
                {currentUser.name}
              </h2>
              <button
                type="button"
                className="cover__button"
                id="openPopup"
                onClick={() => openPopup(editProfilePopup)}
              >
                <img
                  src={pencil}
                  alt="Editar"
                  className="cover__button-image"
                />
              </button>
            </div>
            <p className="cover__role cover__container__info-role">
              {currentUser.about}
            </p>
          </div>

          <div
            className="cover__plusbutton"
            onClick={() => openPopup(newCardPopup)}
          >
            <img
              src={plusButton}
              alt="Botón más"
              className="cover__plusbutton-image"
            />
          </div>
        </div>
      </section>

      <ul className="elements">
        {cards.map((card) => (
          <Card
            key={card._id}
            card={card}
            onCardClick={setSelectedCard}
            onCardLike={onCardLike}
            onCardDelete={onCardDelete}
          />
        ))}
      </ul>

      {selectedCard && (
        <ImagePopup card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </main>
  );
}
