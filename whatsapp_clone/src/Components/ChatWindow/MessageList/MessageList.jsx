
import Message from "./Message/Message"
import "./MessageList.css"

function MessageList({ messages }) {
  return (
    <div className="message-list">
      {messages.map((message) => (
        <Message
          key={message.id}
          text={message.text}
          time={message.time}
          sent={message.sent}
        />
      ))}
    </div>
  )
}
export default MessageList
