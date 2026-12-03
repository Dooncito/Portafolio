import { useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './sections/Hero.jsx'
import About from './sections/About.jsx'
import Experience from './sections/Experience.jsx'
import Projects from './sections/Projects.jsx'
import Skills from './sections/Skills.jsx'
import Education from './sections/Education.jsx'
import Awards from './sections/Awards.jsx'
import Contact from './sections/Contact.jsx'
import Footer from './sections/Footer.jsx'
import CaseStudy from './pages/CaseStudy.jsx'
import { projects } from './data/projects.js'

const leerCaso = () => projects.find((p) => window.location.hash === `#/proyecto/${p.id}`)

export default function App() {
  const [caso, setCaso] = useState(leerCaso)

  useEffect(() => {
    const onHash = () => setCaso(leerCaso())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const cerrar = () => {
    history.pushState(null, '', window.location.pathname + window.location.search)
    setCaso(undefined)
  }

  return (
    <MotionConfig reducedMotion="user">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:fixed focus:z-50 focus:bg-surface focus:p-3">Saltar al contenido</a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Awards />
        <Contact />
      </main>
      <Footer />
      {caso && <CaseStudy key={caso.id} p={caso} onClose={cerrar} />}
    </MotionConfig>
  )
}
