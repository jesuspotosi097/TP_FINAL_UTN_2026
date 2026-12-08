import React from 'react'
import { useContext } from 'react'
import ContactMessage from './ContactMessage/ContactMessage'
import { ContactContext } from '../../../Context/ContactContext'

export default function ContactList() {
    console.log('entre al componente')
    const result = useContext(ContactContext)
    console.log(`Obtengo ${result}`)
    

    const contacts = result.contacts
    
     if(contacts.length === 0){
        return <span>No hay contactos agregados</span>
    }
    const contactListJSX = []
    for(const contact of contacts){
        let ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1].contenido
        contactListJSX.push(
                <li>
                    <ContactMessage
                    title={contact.avatar}
                    name={contact.nombre}
                    message={ultimo_mensaje}
                    hour={formatMessageDate(contact.mensajes[contact.mensajes.length-1].fecha)}
                    quantity={getUnreadMessages(contact)}
                    />
                </li>
        )
    }
  return (
    <ol className='ContactList'>
        {contactListJSX}
    </ol>
  )
}

function formatMessageDate(dateString) {
  const date = new Date(dateString);
  const now = new Date();

  const messageDay = new Date(
    date.getFullYear(),
    date.getMonth(),
    date.getDate()
  );

  const today = new Date(
    now.getFullYear(),
    now.getMonth(),
    now.getDate()
  );

  const difference = Math.floor(
    (today - messageDay) / (1000 * 60 * 60 * 24)
  );

  // Si es hoy, mostramos la hora.
  if (difference === 0) {
    return date.toLocaleTimeString("es-AR", {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Si fue ayer.
  if (difference === 1) {
    return "Ayer";
  }

  // Si fue durante esta semana.
  if (difference > 1 && difference < 7) {
    return date.toLocaleDateString("es-AR", {
      weekday: "long",
    });
  }

  // Si es más antiguo.
  return date.toLocaleDateString("es-AR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function getUnreadMessages(contact) {
  return contact.mensajes.filter(
    (mensaje) =>
      mensaje.autorId !== "yo" &&
      mensaje.estado !== "VISTO"
  ).length;
}
