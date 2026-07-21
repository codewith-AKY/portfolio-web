import React from 'react'
import Hero from '../components/Hero'
import About from '../components/About'
import Skill from '../components/Skills'
import Project from '../components/Projects'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

const Home = () => {
  return (
    <div>
        <Hero />
        <About/>
        <Skill/>
        <Project/>
        <Contact/>
        <Footer/>
    </div>
  )
}

export default Home
