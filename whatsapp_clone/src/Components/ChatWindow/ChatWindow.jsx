import { useContext } from "react";
import ChatHeader from "./ChatHeader/ChatHeader"
import MessageList from "./MessageList/MessageList";
import MessageInput from "./MessageInput/MessageInput";
import { ContactContext } from "../../Context/ContactContext";
import "./ChatWindow.css";

// Recibe el contacto seleccionado lo busca MessageScreen con el id de la URL
function ChatWindow({ contact }) {
  const { addMessage } = useContext(ContactContext)

  function handleSend(text) {
    addMessage(contact.id, text)
  }

  return (
    <section className="chat-window">
      <ChatHeader contact={contact} />
      <MessageList messages={contact.mensajes} contactName={contact.nombre} />
      <MessageInput onSend={handleSend} />
    </section>
  );
}
export default ChatWindow;
