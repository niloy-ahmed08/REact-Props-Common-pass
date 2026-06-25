import React from 'react'
import Card from './Card'
import cardimg from '../assets/banner.png'
import cardimg2 from '../assets/bng.jpg'
import cardimg3 from '../assets/react.svg'
import Btn from './Btn'

const Service = () => {
    return (
        <div className='py-25'>
            <div className="container">
                <div className='flex justify-between'>
                    <Card 
                    imgsrc={cardimg}
                    title="javascript"
                    description="we are learning React js"
                    btntext="Learn react"
                    />
                    <Card 
                    imgsrc={cardimg2}
                    title="react"
                    description="we are learning React js"
                    btntext="Learn react"
                    />
                    <Card 
                    imgsrc={cardimg3}
                    title="tawlinds"
                    description="we are learning tawlinds"
                    btntext="Learn tawlinds"
                    />
                </div>
                <Btn  className="mt-8 bg-black! text-white! block mx-auto ">Onclick</Btn>

            </div>

        </div>
    )
}

export default Service
