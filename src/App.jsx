import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Project from './components/Project.jsx'
import Experience from './components/Experience.jsx'
import Skill from './components/Skill.jsx'
import Footer from './components/Footer.jsx'
import Contact from './components/Contact.jsx'
import  { ThemeContext,ThemeProvider } from './components/ThemeContext.jsx'


export default function App() {
  return (
   <ThemeProvider>

      <Navbar/>
      <Hero/>
      <Skill/>
      <About/>
      <Experience/>
      <Project/>
      <Contact/>
      <Footer/>
 
   </ThemeProvider>
  )
}