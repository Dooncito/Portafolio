import { motion } from 'framer-motion'
import { ArrowRight, Mail } from 'lucide-react'
import { config } from '../data/config.js'
import DataVisual from '../components/DataVisual.jsx'
import { BotonCV, BotonExterno } from '../components/Links.jsx'

export default function Hero() {
  return (
    <section id="inicio" className="grid-bg">
      <div className="mx-auto grid min-h-screen max-w-6xl items-center gap-10 px-5 pt-24 pb-12 lg:grid-cols-[1.2fr_1fr]">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <p className="text-sm font-semibold text-teal">{config.titulo}</p>
          <h1 className="mt-4 text-4xl leading-tight font-extrabold md:text-6xl">{config.nombre}</h1>
          <p className="mt-5 max-w-xl text-lg text-muted">{config.frase}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a className="btn btn-primary" href="#proyectos">Ver proyectos<ArrowRight size={16} /></a>
            <BotonCV />
            <a className="btn" href="#contacto"><Mail size={16} />Contactarme</a>
            <BotonExterno href={config.github}>Ver GitHub</BotonExterno>
            <BotonExterno href={config.linkedin}>Ver LinkedIn</BotonExterno>
          </div>
        </motion.div>
        <div className="flex justify-center"><DataVisual /></div>
      </div>
    </section>
  )
}
