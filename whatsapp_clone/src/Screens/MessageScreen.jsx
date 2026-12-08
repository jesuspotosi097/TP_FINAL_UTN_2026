import React from 'react'
import Sidebar from '../Components/Sidebar/Sidebar'
import ContactPanel from '../Components/ContactPanel/ContactPanel'
import ChatWindow from '../Components/ChatWindow/ChatWindow'
import './MessageScreen.css'

export default function MessageScreen() {
  return (
    <div className='ContainerMain'>
        <Sidebar/>
        <ContactPanel/>
        <ChatWindow/>
    </div>
  )
}
