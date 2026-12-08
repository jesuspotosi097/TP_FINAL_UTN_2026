import "./Message.css"

const statusIcons = {
  ENVIADO: "✓",
  RECIBIDO: "✓✓",
  VISTO: "✓✓",
}

function Message({ author, text, time, status, sent }) {
  return (
    <div className={`message ${sent ? "message-sent" : "message-received"}`}>
      <span className="message-author">{author}</span>
      <p className="message-text">{text}</p>

      <span className="message-meta">
        {time}
        {sent && (
          <span
            className={`message-status ${status === "VISTO" ? "message-status--seen" : ""}`}
            title={status}
          >
            {statusIcons[status] || ""}
          </span>
        )}
      </span>
    </div>
  )
}
export default Message
