import React from 'react'

const ChatMessage = ({name , message}) => {
  return (
    <div className=' flex items-center shadow-sm border-b-2'>
                <img className="px-1  w-6 h-4 my-3 hover:cursor-pointer" alt="Ytd" src="https://cdn-icons-png.flaticon.com/512/1144/1144760.png" />

                <div>
                    <span className=' font-bold mr-3 text-black'> {name}</span>
                    <span> {message}</span>
                </div>

    </div>
  )
}

export default ChatMessage