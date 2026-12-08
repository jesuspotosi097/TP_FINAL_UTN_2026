import React from 'react'
import "./SidebarButton.css"

export default function SidebarButton(props) {
  return (
    <button
        className={`sidebar-button ${props.status ? "active" : ""}`}
        title={props.title}
    >   
        {props.icon}
    </button>
  )
}