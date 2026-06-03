import { useState } from 'react'

import './App.css'
import { Route, Router, Routes } from 'react-router-dom'
import Mion from './Mion'
import Pain from './Pain'
import Super from './Super'

function App() {
  const [count, setCount] = useState(0)

  return (
  <>
  <div className="box">
    <h1 className='pass'>Super Delucios</h1>
    <div className="ser1">
      <a href="/">
      <div className="card">
      <img src="./1.png" alt="" />
    </div>
      </a>
    <a href="/chiken">
    <div className="card">
      <img src="./2.png" alt="" />
    </div>
    </a>
    <a href="/pizza">
    <div className="card">
      <img src="./3.png" alt="" />
    </div>
    </a>
    </div>
    <div className="bag">
      <img src="./4.png" alt="" />
      <img src="./5.png" alt="" />
    </div>
  </div>
  <h1 className='Pass'>Popular Restoran</h1>
  <Routes>
    <Route path='/'element={<Mion/>} />
    <Route path='/pizza'element={<Pain/>} />
    <Route path='/chiken'element={<Super/>} />
  </Routes>
  </>
  )
}

export default App
