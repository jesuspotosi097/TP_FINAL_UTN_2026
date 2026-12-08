import React from 'react'
import { Link } from 'react-router'
import Profile from './Profile'
import './ContactMessage.css'

export default function ContactMessage(props) {
  let profile
  if (props.avatar) {
    profile = <img
      className="Avatar"
      src={props.avatar}
      alt={`Foto de ${props.name}`}
    />
  } else {
    profile = <Profile title={props.name[0].toUpperCase()} />
  }
  const hasUnread = props.quantity > 0

  return (
    <Link
      to={`/contacto/${props.id}`}
      className={`MessageElement ${props.selected ? 'MessageElementSelected' : ''}`}
    >
      <div className='Container'>
        {profile}
        <div className='ContainerTextMessage'>
          <h3>{props.name}</h3>
          <p>{props.message}</p>
        </div>
      </div>
      <div className='ContainerHourQuantityMessage'>
        <span className={`ContainerHour ${hasUnread ? 'ContainerHourUnread' : ''}`}>
          {props.hour}
        </span>
      
        {/*Si hay mensajes no leidos muestro, si no hay no muestro*/
        hasUnread && (
          <span className='ContainerMessage'>
            {props.quantity}
          </span>
        )}
      </div>
    </Link>
  )
}
