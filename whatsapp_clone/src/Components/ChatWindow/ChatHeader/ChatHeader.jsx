import "./ChatHeader.css";
import OptionList from "./OptionHeader/OptionList";
import Profile from "../../ContactPanel/ContactList/ContactMessage/Profile";

function ChatHeader(contact) {
  let profile
  if(contact.avatar){
    profile =<img
    className="chat-header__avatar"
    src={contact.avatar}
    alt={`Foto de ${contact.name}`}
    />
  }else{
    profile = <Profile title= {contact.name[0].toUpperCase()}/>
  }

  return (
    <header className="chat-header">
      <div className="chat-header__contact">
        {profile}
        <div className="chat-header__info">
          <h2 className="chat-header__name">{contact.name}</h2>
          <span className="chat-header__status">
            {contact.status || "En línea"}
          </span>
        </div>
      </div>

      <div className="chat-header__actions">
        <OptionList/>
      </div>
    </header>
  );
}
export default ChatHeader;