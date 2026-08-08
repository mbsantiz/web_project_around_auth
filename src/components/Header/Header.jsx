import logo from "../../images/Vector.svg";
import line from "../../images/Line.png";

export default function Header() {
  return (
    <header className="header">
      <div className="header__container">
        <img
          src={logo}
          alt="Logotipo de Around the U.S"
          className="header__logo"
        />
        <img src={line} alt="Línea de separación" className="header__line" />
      </div>
    </header>
  );
}
