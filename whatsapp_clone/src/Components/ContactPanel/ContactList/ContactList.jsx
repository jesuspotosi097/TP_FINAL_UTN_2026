import React from 'react'
import { useContext } from 'react'
import { useParams } from 'react-router'
import ContactMessage from './ContactMessage/ContactMessage'
import { ContactContext } from '../../../Context/ContactContext'
import { formatMessageDate } from '../../../utils/formatDate'
import './ContactList.css'

export default function ContactList({ search = "", activeFilter = "all" }) {
    const { contacts } = useContext(ContactContext)
    const { id: selectedId } = useParams()

    if (contacts.length === 0) {
        return <span className='ContactListEmpty'>No hay contactos agregados</span>
    }

    const searchText = search.trim().toLowerCase()
    const filteredContacts = contacts.filter((contact) => {
        if (searchText && !contact.nombre.toLowerCase().includes(searchText)) {return false}
        if (activeFilter === "unread"){ return getUnreadMessages(contact) > 0 }
        if (activeFilter === "favorites" || activeFilter === "groups") {return false}
        return true 
    })

    if (filteredContacts.length === 0) {
        return <span className='ContactListEmpty'>No se encontraron chats</span>
    }

    return (
        <ol className='ContactList'>
            {filteredContacts.map((contact) => {
                const ultimo_mensaje = contact.mensajes[contact.mensajes.length - 1]
                return (
                    <li key={contact.id}>
                        <ContactMessage
                            id={contact.id}
                            avatar={contact.avatar}
                            name={contact.nombre}
                            message={ultimo_mensaje ? ultimo_mensaje.contenido : ""}
                            hour={ultimo_mensaje ? formatMessageDate(ultimo_mensaje.fecha) : ""}
                            quantity={getUnreadMessages(contact)}
                            selected={String(contact.id) === selectedId}
                        />
                    </li>
                )
            })}
        </ol>
    )
}

function getUnreadMessages(contact) {
  return contact.mensajes.filter(
    (mensaje) =>
      mensaje.autorId !== "yo" &&
      mensaje.estado !== "VISTO"
  ).length;
}
