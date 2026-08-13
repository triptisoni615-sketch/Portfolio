import React from 'react'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import  { ThemeContext,ThemeProvider } from './components/ThemeContext.jsx'


export default function App() {
  return (
   <ThemeProvider>

      <Navbar/>
      <Hero/>
      <About/>
 
   </ThemeProvider>
  )
}