import React, { useContext } from 'react'
import SideBar from '../components/SideBar'
import ChatContainer from '../components/ChatContainer'
import RightSideBar from '../components/RightSideBar'
import { chatContext } from '../../context/chatContext'

const HomePage = () => {
  const { selectedUser } = useContext(chatContext);

  return (
    <div className='w-full h-screen sm:px-[15%] sm:py-[5%]'>
      <div className={`backdrop-blur-xl border-2 border-gray-600
        rounded-2xl overflow-hidden h-full grid relative
        ${selectedUser
          ? 'grid-cols-1 md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]'
          : 'grid-cols-1 md:grid-cols-2'
        }`}>

        <SideBar />
        <ChatContainer />
        <RightSideBar />
      </div>
    </div>
  )
}

export default HomePage
