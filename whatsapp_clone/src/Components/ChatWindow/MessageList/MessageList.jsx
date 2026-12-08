import { useEffect, useRef } from "react"
import Message from "./Message/Message"
import { formatHour } from "../../../utils/formatDate"
import "./MessageList.css"

function MessageList({ messages, contactName }) {
  const endRef = useRef(null)

  // Cada vez que llega un mensaje nuevo bajamos hasta el final
  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "end" })
  }, [messages.length])

  if (messages.length === 0) {
    return (
      <div className="message-list message-list--empty">
        <span>Todavía no hay mensajes. ¡Escribí el primero!</span>
      </div>
    )
  }

  return (
    <div className="message-list">
      {messages.map((message) => {
        const sent = message.autorId === "yo"
        return (
          <Message
            key={message.id}
            author={sent ? "Yo" : contactName}
            text={message.contenido}
            time={formatHour(message.fecha)}
            status={message.estado}
            sent={sent}
          />
        )
      })}
      <div ref={endRef} />
    </div>
  )
}
export default MessageList
