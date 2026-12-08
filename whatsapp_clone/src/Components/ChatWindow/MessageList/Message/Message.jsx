import "./Message.css"

function Message({ text, time, sent }) {
  return (
    <div className={`message ${sent ? "message-sent" : "message-received"}`}>
      <p className="message-text">{text}</p>

      <span className="message-time">
        {time}
      </span>
    </div>
  )
}
export default Message
