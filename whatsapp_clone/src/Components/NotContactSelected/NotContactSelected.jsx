import React from 'react'
import './NotContactSelected.css'

export default function NotContactSelected() {
  return (
    <section className='not-contact-selected'>
      <div className='not-contact-selected__card'>
        <svg className='not-contact-selected__icon' viewBox="0 0 24 24" width="72" height="72" fill="currentColor" aria-hidden="true">
          <path fillRule="evenodd" d="M22 6.67C22 5.19 20.8 4 19.33 4H1.8a1 1 0 0 0-.85 1.53L3 9v8.33C3 18.81 4.2 20 5.67 20h13.66c1.48 0 2.67-1.2 2.67-2.67V6.67ZM7 10a1 1 0 0 1 1-1h9a1 1 0 1 1 0 2H8a1 1 0 0 1-1-1Zm1 3a1 1 0 1 0 0 2h6a1 1 0 1 0 0-2H8Z" clipRule="evenodd" />
        </svg>
        <h2 className='not-contact-selected__title'>WhatsApp Web</h2>
        <p className='not-contact-selected__text'>
          Aún no has seleccionado ningún contacto
        </p>
        <p className='not-contact-selected__hint'>
          Elegí un chat de la lista para ver la conversación y enviar mensajes.
        </p>
      </div>
    </section>
  )
}
