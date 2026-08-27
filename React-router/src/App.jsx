import React from 'react'
import './App.css'

import Home from './Components/Home'
import About from './Components/About'
import Skills from './Components/Skills'
import Projects from './Components/Project'
import Contact from './Components/Contact'
import Navbar from './Components/Navbar'

import { Route, Routes } from 'react-router-dom'

export default function App() {
  return (
    <div>
      <h1>Welcome to React Routing</h1>

      <Navbar />

      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/about' element={<About />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/skills' element={<Skills />} />
        <Route path='/project' element={<Projects />} />
      </Routes>
    </div>
  )
}