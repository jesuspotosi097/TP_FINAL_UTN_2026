import { useState } from "react";
import "./MessageInput.css";
import SidebarButton from '../../Sidebar/SidebarButton'
import Attach from '../../ImageSgv/Attach'
import Stikert from '../../ImageSgv/Stikert'
import MessageAudio from '../../ImageSgv/MessageAudio'

function MessageInput(onSend) {
  const [text, setText] = useState("");

  /*Funcion asociada al formulario*/
  function handleSubmit(event) {
    event.preventDefault();

    const message = text.trim();
    if (!message) return;

    onSend(message);
    setText("");
  }

  function handleKeyDown(event) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      event.currentTarget.form.requestSubmit();
    }
  }

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <SidebarButton
      title = 'Adjuntar'
      icon = {<Attach/>}
      />
      <SidebarButton
      title = 'Stikert'
      icon = {<Stikert/>}
      />
      <textarea
        className="message-input__field"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe un mensaje"
        rows={1}
      />
      <SidebarButton
      title = 'Grabar Audio'
      icon = {<MessageAudio/>}
      />
    </form>
  );
}

export default MessageInput;
