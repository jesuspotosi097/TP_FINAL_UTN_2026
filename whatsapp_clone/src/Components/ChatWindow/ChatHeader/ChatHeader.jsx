import { Link } from "react-router";
import "./ChatHeader.css";
import OptionList from "./OptionHeader/OptionList";
import Profile from "../../ContactPanel/ContactList/ContactMessage/Profile";
import { formatLastConnection } from "../../../utils/formatDate";


function ChatHeader({ contact }) {
  let profile
  if (contact.avatar) {
    profile = <img
      className="chat-header__avatar"
      src={contact.avatar}
      alt={`Foto de ${contact.nombre}`}
    />
  } else {
    profile = <Profile title={contact.nombre[0].toUpperCase()} />
  }

  return (
    <header className="chat-header">
      <div className="chat-header__contact">
        <Link to="/" className="chat-header__back" title="Volver a los chats" aria-label="Volver a los chats">
          <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">
            <path d="M12 4l1.4 1.4L7.8 11H20v2H7.8l5.6 5.6L12 20l-8-8 8-8z" />
          </svg>
        </Link>
        {profile}
        <div className="chat-header__info">
          <h2 className="chat-header__name">{contact.nombre}</h2>
          <span className="chat-header__status" title={contact.estado}>
            {formatLastConnection(contact.ultima_conexion)}
          </span>
        </div>
      </div>

      <div className="chat-header__actions">
        <OptionList />
      </div>
    </header>
  );
}
export default ChatHeader;
