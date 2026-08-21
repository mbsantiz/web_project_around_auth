import avatar from "../../images/image.jpg";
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

const cards = [
  {
    isLiked: false,
    _id: "5d1f0611d321eb4bdcd707dd",
    name: "Yosemite Valley",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_yosemite.jpg",
    owner: "5d1f0611d321eb4bdcd707dd",
    createdAt: "2019-07-05T08:10:57.741Z",
  },
  {
    isLiked: false,
    _id: "5d1f064ed321eb4bdcd707de",
    name: "Lake Louise",
    link: "https://practicum-content.s3.us-west-1.amazonaws.com/web-code/moved_lake-louise.jpg",
    owner: "5d1f0611d321eb4bdcd707dd",
    createdAt: "2019-07-05T08:11:58.324Z",
  },
];

export default function Main() {
  const [popup, setPopup] = useState(null);
  const [selectedCard, setSelectedCard] = useState(null);
  const newCardPopup = { title: "Nuevo lugar", children: <NewCard /> };
  const editProfilePopup = {
    title: "Editar perfil",
    children: <EditProfile />,
  };
  const editAvatarPopup = {
    title: "Cambiar foto de perfil",
    children: <EditAvatar />,
  };

  const removeCardPopup = {
    title: "¿Estás seguro?",
    children: <RemoveCard />,
  };

  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  return (
    <main>
      <section className="cover">
        <div className="cover__container">
          <div
            className="cover__avatar"
            onClick={() => handleOpenPopup(editAvatarPopup)}
          >
            <img
              src={avatar}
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
                Jacques Cousteau
              </h2>
              <button
                type="button"
                className="cover__button"
                id="openPopup"
                onClick={() => handleOpenPopup(editProfilePopup)}
              >
                <img
                  src={pencil}
                  alt="Editar"
                  className="cover__button-image"
                />
              </button>
            </div>
            <p className="cover__role cover__container__info-role">
              Explorador
            </p>
          </div>

          <div
            className="cover__plusbutton"
            onClick={() => handleOpenPopup(newCardPopup)}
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
          <Card key={card._id} card={card} onCardClick={setSelectedCard} />
        ))}
      </ul>

      {popup && (
        <Popup onClose={handleClosePopup} title={popup.title}>
          {popup.children}
        </Popup>
      )}
      {selectedCard && (
        <ImagePopup card={selectedCard} onClose={() => setSelectedCard(null)} />
      )}
    </main>
  );
}
