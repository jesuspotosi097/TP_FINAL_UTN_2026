import React from 'react'
import { Link, useLocation } from 'react-router'
import Sidebar from '../Components/Sidebar/Sidebar'
import './NotFoundScreen.css'

// Ruta comodin "*": cualquier seccion que todavia no tiene interfaz
export default function NotFoundScreen({ message }) {
  const location = useLocation()

  return (
    <div className='not-found'>
      <Sidebar />
      <main className='not-found__content'>
        <span className='not-found__code'>404</span>
        <h1 className='not-found__title'>Página en construcción</h1>
        <p className='not-found__text'>
          {message || `La sección "${location.pathname}" todavía no está disponible.`}
        </p>
        <Link to='/' className='not-found__button'>Volver a los chats</Link>
      </main>
    </div>
  )
}
