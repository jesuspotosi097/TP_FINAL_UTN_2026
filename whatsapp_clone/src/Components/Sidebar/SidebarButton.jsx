import React from 'react'
import { Link } from 'react-router'
import "./SidebarButton.css"


export default function SidebarButton(props) {
  const className = `sidebar-button ${props.status ? "active" : ""}`

  if (props.to) {
    return (
      <Link to={props.to} className={className} title={props.title}>
        {props.icon}
      </Link>
    )
  }

  return (
    <button
      type={props.type || "button"}
      className={className}
      title={props.title}
      onClick={props.onClick}
      disabled={props.disabled}
    >
      {props.icon}
    </button>
  )
}
