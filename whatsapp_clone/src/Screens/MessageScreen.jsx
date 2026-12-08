import React, { useContext, useEffect } from 'react'
import { useParams } from 'react-router'
import Sidebar from '../Components/Sidebar/Sidebar'
import ContactPanel from '../Components/ContactPanel/ContactPanel'
import ChatWindow from '../Components/ChatWindow/ChatWindow'
import { ContactContext } from '../Context/ContactContext'
import NotFoundScreen from './NotFoundScreen'
import './MessageScreen.css'

// Ruta "/contacto/:id": lista de contactos y chat del contacto elegido
export default function MessageScreen() {
  const { id } = useParams()
  const { getContactById, markAsRead } = useContext(ContactContext)
  const contact = getContactById(id)

  // Al entrar al chat marcamos sus mensajes como leidos
  useEffect(() => {
    if (contact) markAsRead(id)
  }, [id])

  // Si el id no existe mostramos la pagina de error
  if (!contact) {
    return <NotFoundScreen message={`No existe un contacto con el id "${id}".`} />
  }

  return (
    <div className='ContainerMain ContainerMain--chat'>
      <Sidebar />
      <ContactPanel />
      <ChatWindow key={contact.id} contact={contact} />
    </div>
  )
}
