import React from 'react'

import Btn from './Btn'

const Card = ({imgsrc,title,description,btntext}) => {
  return (
    <div className='w-75 p-5 border rounded-lg'>
      <img src={imgsrc} alt="" />
      <h2 className='text-black py-2 text-xl font-bold'>{title}</h2>
      <p className='mb-2 '>{description}</p>
        <Btn>{btntext}</Btn>
    </div>
  )
}

export default Card
