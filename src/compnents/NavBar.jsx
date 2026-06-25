import React from 'react'
import logo from '../assets/vite.svg'
import Btn from './Btn'

function NavBar() {
    return (
        <>
            <nav className='bg-black py-5'>
                <div className="container">
                    <div className='flex justify-between items-center'>
                        <div>
                            <img src={logo} alt="" />
                        </div>
                        <ul className='text-white text-xl flex gap-10'>
                            <li><a href="#">Home</a></li>
                            <li><a href="#">About</a></li>
                            <li><a href="#">Service</a></li>
                            <li><a href="#">Contect</a></li>
                        </ul>
                         <Btn className='hover:bg-red-300 hover:text-black'>Service</Btn>

                    </div>

                </div>

            </nav>
        </>
    )
}

export default NavBar
