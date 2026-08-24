export default function EditAvatar({ onUpdateAvatar }) {
  function handleSubmit(e) {
    e.preventDefault();
    onUpdateAvatar({
      avatar: e.target.avatar.value,
    });
  }

  return (
    <form
      className="popup__form"
      onSubmit={handleSubmit}
      name="edit-form"
      id="editAvatar"
      noValidate
    >
      <label className="popup__field">
        <input
          className="popup__input popup__input_type_image"
          id="Avatar"
          minLength="2"
          name="avatar"
          placeholder="Imagen"
          required
          type="url"
        />
        <span className="popup__line"></span>
        <span className="popup__error" id="avatar-error"></span>
      </label>

      <button id="saveAvatar" type="submit" className="popup__savebutton">
        Guardar
      </button>
    </form>
  );
}
