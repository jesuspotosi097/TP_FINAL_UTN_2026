import { useState } from "react";
import "./MessageInput.css";
import SidebarButton from '../../Sidebar/SidebarButton'
import Attach from '../../ImageSgv/Attach'
import Stikert from '../../ImageSgv/Stikert'
import MessageAudio from '../../ImageSgv/MessageAudio'


function SendIcon() {
  return (
    <div className='ContanierSvg'>
      <svg viewBox="0 0 24 24" height="24" width="24" fill="currentColor">
        <path d="M3.4 20.4 20.85 12.92a1 1 0 0 0 0-1.84L3.4 3.6a.99.99 0 0 0-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91Z" />
      </svg>
    </div>
  )
}


function MessageInput({ onSend }) {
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

  const hasText = text.trim().length > 0

  return (
    <form className="message-input" onSubmit={handleSubmit}>
      <SidebarButton
        title='Adjuntar'
        to='/en-construccion'
        icon={<Attach />}
      />
      <SidebarButton
        title='Stickers'
        to='/en-construccion'
        icon={<Stikert />}
      />
      <textarea
        className="message-input__field"
        value={text}
        onChange={(event) => setText(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Escribe un mensaje"
        aria-label="Escribe un mensaje"
        rows={1}
        autoFocus
      />
      {hasText ? (
        <SidebarButton
          type='submit'
          title='Enviar'
          icon={<SendIcon />}
        />
      ) : (
        <SidebarButton
          title='Grabar audio'
          to='/en-construccion'
          icon={<MessageAudio />}
        />
      )}
    </form>
  );
}

export default MessageInput;
