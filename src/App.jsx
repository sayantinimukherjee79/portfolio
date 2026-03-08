import React from 'react'
import Home from './pages/Home'
import About from './pages/About'
import Myskill from './pages/Myskill'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import Navbar from './componenets/Navbar'
import Footer from './componenets/Footer'
import ScrollToTop from "./componenets/ScrollToTop";

function App() {
  return (
    <div>
      <Navbar />

      <div id='home'>
        <Home />
      </div>
      
      <div id='about'>
        <About />
      </div>
      
      <div id='myskill'>
        <Myskill />
      </div>
      
      <div id='projects'>
        <Projects />
      </div>
      
      <div id='contacts'>
        <Contact />
      </div>
      <ScrollToTop />
      <Footer />

    </div>
  )
}

export default App