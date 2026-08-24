import closeIcon from "../../../../images/CloseIcon.png";
import { useEffect } from "react";

export default function Popup(props) {
  const { onClose, title, children } = props;

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  return (
    <div
      className="popup"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={`popup__container ${!title ? "popup__content_content_image" : ""}`}
      >
        {" "}
        <button
          aria-label="Close modal"
          className="popup__close"
          type="button"
          onClick={onClose}
        >
          <img src={closeIcon} alt="Cerrar" />
        </button>
        {title && <h3 className="popup__title">{title}</h3>}
        {children}
      </div>
    </div>
  );
}
