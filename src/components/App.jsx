import Footer from "./Footer/Footer";
import Header from "./Header/Header";
import Main from "./Main/Main";
import api from "../utils/api";
import CurrentUserContext from "../contexts/CurrentUserContext";
import { useState, useEffect } from "react";
import Popup from "./Main/components/Popup/Popup";

function App() {
  const [currentUser, setCurrentUser] = useState({});
  const [cards, setCards] = useState([]);
  const [popup, setPopup] = useState(null);

  function handleOpenPopup(popup) {
    setPopup(popup);
  }

  function handleClosePopup() {
    setPopup(null);
  }

  useEffect(() => {
    Promise.all([api.getUserInfo(), api.getInitialCards()])
      .then(([userData, cardsData]) => {
        setCurrentUser(userData);
        setCards(cardsData);
      })
      .catch((err) => console.error(err));
  }, []);

  async function handleCardLike(card) {
    const isLiked = card.isLiked;

    await api
      .changeLikeCardStatus(card._id, !isLiked)
      .then((newCard) => {
        setCards((state) =>
          state.map((currentCard) =>
            currentCard._id === card._id ? newCard : currentCard,
          ),
        );
      })
      .catch((error) => console.error(error));
  }

  async function handleCardDelete(card) {
    await api
      .deleteCard(card._id)
      .then(() => {
        setCards((state) =>
          state.filter((currentCard) => currentCard._id !== card._id),
        );
      })
      .catch((error) => console.error(error));
  }

  async function handleAddCard(card) {
    await api
      .addNewCard(card.name, card.link)
      .then((newCard) => {
        setCards((state) => [newCard, ...state]);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  async function handleUpdateUser(user) {
    await api
      .editProfile(user.name, user.about)
      .then((updatedUser) => {
        setCurrentUser(updatedUser);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  async function handleUpdateAvatar(avatar) {
    await api
      .updateAvatar(avatar.avatar)
      .then((updatedAvatar) => {
        setCurrentUser(updatedAvatar);
        handleClosePopup();
      })
      .catch((error) => console.error(error));
  }

  return (
    <CurrentUserContext.Provider value={currentUser}>
      <div className="page">
        <Header />

        <Main
          cards={cards}
          onCardLike={handleCardLike}
          onCardDelete={handleCardDelete}
          openPopup={handleOpenPopup}
          closePopup={handleClosePopup}
          onUpdateProfile={handleUpdateUser}
          onUpdateAvatar={handleUpdateAvatar}
          onAddCard={handleAddCard}
        />
        {popup && (
          <Popup onClose={handleClosePopup} title={popup.title}>
            {popup.children}
          </Popup>
        )}
        <Footer />
      </div>
    </CurrentUserContext.Provider>
  );
}

export default App;
