import React from 'react'

const Btn = ({children,className}) => {
  return (
    <button className={`py-3 px-5 bg-blue-600 text-white text-xl rounded-lg ${className}`}>
    {children}
    </button>
  )
}

export default Btn
