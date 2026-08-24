export default function NewCard({ onAddCard }) {
  function handleSubmit(e) {
    e.preventDefault();
    onAddCard({
      name: e.target["card-name"].value,
      link: e.target.link.value,
    });
  }

  return (
    <form
      className="popup__form"
      onSubmit={handleSubmit}
      name="card-form"
      id="new-card-form"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_card-name"
          id="card-name"
          maxLength="30"
          minLength="1"
          name="card-name"
          placeholder="Title"
          required
          type="text"
        />
        <span className="popup__line"></span>
        <span className="popup__error" id="card-name-error"></span>
      </label>
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_url"
          id="card-link"
          name="link"
          placeholder="Image link"
          required
          type="url"
        />
        <span className="popup__line"></span>
        <span className="popup__error" id="card-link-error"></span>
      </label>

      <button className="button popup__savebutton" type="submit">
        Guardar
      </button>
    </form>
  );
}
