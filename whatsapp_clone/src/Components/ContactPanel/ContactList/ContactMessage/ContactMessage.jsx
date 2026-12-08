import React from 'react'
import Profile from './Profile'
import './ContactMessage.css'
import '../../../ChatWindow/ChatHeader/ChatHeader.css'

export default function ContactMessage(props) {
      let profile
      if(props.avatar){
        profile =<img
        className="chat-header__avatar"
        src={props.avatar}
        alt={`Foto de ${props.name}`}
        />
      }else{
        profile = <Profile title= {props.name[0].toUpperCase()}/>
      }
  return (
    <button className='MessageElement'>
        <div className='Container'>
             {profile}
            <div className='ContainerTextMessage'>
                <h3>{props.name}</h3>
                <p>{props.message}</p>
            </div>
        </div>
        <div className='ContainerHourQuantityMessage'>
            <span className='ContainerHour'>
                {props.hour}
            </span>
            <span className='ContainerMessage'>
                {props.quantity}
            </span>
        </div>
    </button>
  )
}
