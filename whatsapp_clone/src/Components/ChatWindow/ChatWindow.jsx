import ChatHeader from "./ChatHeader/ChatHeader"
import MessageList from "./MessageList/MessageList";
import MessageInput from "./MessageInput/MessageInput";

import "./ChatWindow.css";

const messages = [
  {
    id: 1,
    text: "Hola, ¿cómo estás?",
    time: "14:30",
    sent: false
  },
  {
    id: 2,
    text: "¡Bien! ¿Y vos?",
    time: "14:31",
    sent: true
  },
  {
    id: 3,
    text: "Todo bien, ¿qué haces?",
    time: "14:32",
    sent: false
  },
  {
    id: 4,
    text: "Acá trabajando en un proyecto de React.",
    time: "14:33",
    sent: true
  }
];

function ChatWindow() {
  return (
    <section className="chat-window">
      <ChatHeader 
        name = 'Jesus'
      />
      <MessageList messages={messages} />
      <MessageInput />
    </section>
  );
}
export default ChatWindow;
