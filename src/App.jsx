import { useState } from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";


import './App.css'
import Home from './Pages/Home'
import Login from './Pages/Auth/Login';
import Register from './Pages/Auth/Ragister';
import StartFree from './Pages/StartFree';
import Pricing from './Pages/Pricing';
import Features from './Pages/Features';

function App() {

  return (
    <>
    
      <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/start-free" element={<StartFree />} />
        <Route path="/pricing" element={<Pricing />} />
                <Route path="/features" element={<Features />} />

      </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
