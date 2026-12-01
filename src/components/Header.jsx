import { Bell } from "lucide-react";
import "./Header.css";

function Header({ title }) {
  return (
    <header className="header">
      <h1 className="header__title">{title}</h1>
      <div className="header__actions">
        <Bell size={20} />
        <div className="header__avatar">R</div>
      </div>
    </header>
  );
}

export default Header;