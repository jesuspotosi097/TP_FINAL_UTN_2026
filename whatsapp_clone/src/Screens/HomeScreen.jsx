import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import ContactPanel from '../Components/ContactPanel/ContactPanel'
import NotContactSelected from '../Components/NotContactSelected/NotContactSelected'
import './MessageScreen.css'

// Ruta "/": lista de contactos + aviso de que no hay chat seleccionado
export default function HomeScreen() {
  return (
    <div className='ContainerMain ContainerMain--home'>
      <Sidebar />
      <ContactPanel />
      <NotContactSelected />
    </div>
  )
}
