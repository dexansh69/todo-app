import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { Route, Routes } from 'react-router'
import { HomePage } from './pages/homePage'
import { Signup } from './pages/signup'

function App() {
  

  return (
    <>
    <Routes>
      <Route index element={<HomePage/>}></Route>
      <Route path='/signup' element={<Signup/>}></Route>
    </Routes>
    </>
  )
}

export default App
