import React, { useEffect, useRef, useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Trusted from './components/Trusted'
import Services from './components/Services'
import Ourwork from './components/Ourwork'
import Teams from './components/Teams'
import Contact from './components/Contact'
import { Toaster } from 'react-hot-toast'
import Footer from './components/Footer'
import { motion } from "motion/react"
const App = () => {

  const dotref=useRef(null)
  const outlineref=useRef( null)
  // pos tracking 
  const mouse=useRef({x:0,y:0})
  const pos=useRef({x:0,y:0})
  useEffect(()=>{
    const handlem=(e)=>{
      mouse.current.x=e.clientX
      mouse.current.y=e.clientY
    }
    document.addEventListener('mousemove',handlem)
    const animate=()=>{
      pos.current.x+=(mouse.current.x-pos.current.x)*0.1
      pos.current.y+=(mouse.current.y-pos.current.y)*0.1

      if(dotref.current && outlineref.current) {
        dotref.current.style.transform=`translate3d(${mouse.current.x-6}px,
        ${mouse.current.y-6}px,0)`
        outlineref.current.style.transform=`translate3d(${pos.current.x-6}px,
        ${pos.current.y-6}px,0)`
      }
      requestAnimationFrame(animate)
    }
    animate()
    return ()=>{
      document.removeEventListener('mousemove',handlem)
    }
  },[])
  const [theme,setTheme]=useState(localStorage.getItem('theme')?localStorage.getItem('theme'):'light')
  return (
    <div className='dark:bg-black relative'>
      <Toaster/>
      <Navbar/>
      <Hero/>
      <Trusted/>
      <Services/>
      <Ourwork/>
      <Teams/>
      <Contact/>
      <Footer/>

      {/* custom curser ring  */}
      <div style={{transition:'transform 0.1s ease-out'}} ref={outlineref} className='fixed top-0 left-0 h-10
      w-10 rounded-full border border-violet-600 pointer-events-none z-[9999]'></div>
      <div ref={dotref} className='fixed top-0 left-0 h-3
      w-3 rounded-full bg-violet-700 pointer-events-none z-[9999]'></div>
    </div>
  )
}

export default App
