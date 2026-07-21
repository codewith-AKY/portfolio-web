import {Routes,Route} from 'react-router-dom';
import React from 'react';
import Home from  './pages/Home'
import AllProjects from './pages/AllProjects'
import Navbar from './components/Navbar';
import Hero from './components/Hero'
import './App.css'

function App() {

  return (
    <>
      <div>
        <Navbar />
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/projects' element={<AllProjects />} />
        </Routes>
      </div>
    </>
  )
}

export default App
