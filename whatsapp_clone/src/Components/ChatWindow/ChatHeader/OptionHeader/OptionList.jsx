import SidebarButton from "../../../Sidebar/SidebarButton";
import React from 'react'
import Call from '../../../ImageSgv/Call'
import VideoCall from '../../../ImageSgv/VideoCall'
import Search from '../../../ImageSgv/Search'
import MenuOption from '../../../ImageSgv/MenuOption'
import './OptionList.css'

const optionList = [
    {
      id:1,
      svg:<VideoCall/>,
      title:'Video Llamada'
    },
    {
      id:2,
      svg:<Call/>,
      title: 'Llamada'
    },
    {
      id:3,
      svg:<Search/>,
      title: 'Buscar'
    },
    {
        id:4,
        svg:<MenuOption/>,
        title: 'Menu'
    }
]
export default function OptionList() {
  return (
    <div className="ContainerOptions">
      {optionList.map((option) => (
        <SidebarButton
          key={option.id}
          to="/en-construccion"
          title={option.title}
          icon={option.svg}
        />
      ))}
    </div>
  );
}
