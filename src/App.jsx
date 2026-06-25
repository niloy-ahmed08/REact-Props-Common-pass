import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import NavBar from './compnents/NavBar'
import Banner from './compnents/Banner'
import Btn from './compnents/btn'
import Service from './compnents/Service'


function App() {


  return (
    <>
<NavBar/>
<Banner/>
<Service/>
    </>
  )
}

export default App
